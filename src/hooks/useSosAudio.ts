import { useCallback, useEffect, useRef, useState } from "react";
import type { IAgoraRTCClient } from "agora-rtc-sdk-ng";
import { useLazyGetSosAudioTokenQuery } from "@/redux/features/liveOperations/liveOperationsApi";

export type SosAudioState = "idle" | "connecting" | "listening" | "error";

const errorMessage = (error: unknown, fallback: string) => {
  if (error && typeof error === "object") {
    const apiMessage = (error as { data?: { message?: string } }).data?.message;
    if (apiMessage) return apiMessage;
    const sdkMessage = (error as { message?: string }).message;
    if (sdkMessage) return sdkMessage;
  }
  return fallback;
};

const JOIN_ATTEMPTS = 4;

/** The backend's tokens expire the second they are issued, so a slow join is refused and needs a new one. */
const isTokenExpired = (error: unknown) => /token timeout|token expired/i.test(errorMessage(error, ""));

// Listens to a resident's SOS audio over Agora as a receive-only audience member.
const useSosAudio = (alertId: number) => {
  const [getToken] = useLazyGetSosAudioTokenQuery();
  const clientRef = useRef<IAgoraRTCClient | null>(null);
  /** Changes on every start and stop, so a join that is still running knows it was cancelled. */
  const sessionRef = useRef(0);
  const mutedRef = useRef(false);
  const [state, setState] = useState<SosAudioState>("idle");
  const [speakers, setSpeakers] = useState(0);
  const [muted, setMuted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const leave = useCallback(async () => {
    sessionRef.current++;
    const client = clientRef.current;
    clientRef.current = null;
    if (!client) return;
    client.remoteUsers.forEach((user) => user.audioTrack?.stop());
    client.removeAllListeners();
    await client.leave().catch(() => undefined);
  }, []);

  const stop = useCallback(async () => {
    await leave();
    setState("idle");
    setSpeakers(0);
  }, [leave]);

  const listen = useCallback(async () => {
    await leave();
    const session = sessionRef.current;
    const isCancelled = () => sessionRef.current !== session;
    setError(null);
    setSpeakers(0);
    setState("connecting");

    const fetchCredentials = async () => {
      const result = await getToken(alertId);
      // A failed request still carries the previous token in `data`.
      if (result.error || !result.data?.data) throw new Error(errorMessage(result.error, "Couldn't get an audio token for this SOS."));
      return result.data.data;
    };

    try {
      // Loaded before the token is requested, so the token is used right away.
      const { default: AgoraRTC } = await import("agora-rtc-sdk-ng");
      if (isCancelled()) return;
      AgoraRTC.setLogLevel(3);
      const client = AgoraRTC.createClient({ mode: "live", codec: "vp8", role: "audience" });
      clientRef.current = client;

      const refreshSpeakers = () => setSpeakers(client.remoteUsers.filter((user) => user.hasAudio).length);

      client.on("user-published", async (user, mediaType) => {
        if (mediaType !== "audio") return;
        await client.subscribe(user, "audio");
        user.audioTrack?.setVolume(mutedRef.current ? 0 : 100);
        user.audioTrack?.play();
        refreshSpeakers();
      });
      client.on("user-unpublished", refreshSpeakers);
      client.on("user-left", refreshSpeakers);
      client.on("token-privilege-will-expire", async () => {
        const renewed = await getToken(alertId);
        if (!renewed.error && renewed.data?.data?.token) await client.renewToken(renewed.data.data.token);
      });
      client.on("connection-state-change", (current, previous, reason) => {
        // A failed join is handled below.
        if (previous === "CONNECTING") return;
        if (current === "DISCONNECTED" && clientRef.current === client && reason !== "LEAVE") {
          clientRef.current = null;
          setError(`Audio connection lost (${reason ?? "unknown reason"}).`);
          setState("error");
          setSpeakers(0);
        }
      });

      for (let attempt = 1; ; attempt++) {
        const { app_id, channel_name, token, uid } = await fetchCredentials();
        if (isCancelled()) return;
        try {
          await client.join(app_id, channel_name, token, uid);
          break;
        } catch (joinError) {
          if (isCancelled()) return;
          if (!isTokenExpired(joinError) || attempt === JOIN_ATTEMPTS) throw joinError;
        }
      }
      if (isCancelled()) {
        await client.leave().catch(() => undefined);
        return;
      }
      setState("listening");
    } catch (joinError) {
      if (isCancelled()) return;
      await leave();
      setError(
        isTokenExpired(joinError)
          ? "The audio token from the server had already expired. Please try again."
          : errorMessage(joinError, "Couldn't connect to the SOS audio channel.")
      );
      setState("error");
    }
  }, [alertId, getToken, leave]);

  const toggleMute = useCallback(() => {
    const next = !mutedRef.current;
    mutedRef.current = next;
    setMuted(next);
    clientRef.current?.remoteUsers.forEach((user) => user.audioTrack?.setVolume(next ? 0 : 100));
  }, []);

  useEffect(() => {
    return () => {
      void leave();
    };
  }, [alertId, leave]);

  return { state, speakers, muted, error, listen, stop, toggleMute };
};

export default useSosAudio;
