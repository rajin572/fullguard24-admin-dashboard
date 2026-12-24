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

// Listens to a resident's SOS audio over Agora as a receive-only audience member.
const useSosAudio = (alertId: number) => {
  const [getToken] = useLazyGetSosAudioTokenQuery();
  const clientRef = useRef<IAgoraRTCClient | null>(null);
  const mutedRef = useRef(false);
  const [state, setState] = useState<SosAudioState>("idle");
  const [speakers, setSpeakers] = useState(0);
  const [muted, setMuted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const leave = useCallback(async () => {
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
    setError(null);
    setSpeakers(0);
    setState("connecting");

    const tokenResult = await getToken(alertId);
    const credentials = tokenResult.data?.data;
    if (!credentials) {
      setError(errorMessage(tokenResult.error, "Couldn't get an audio token for this SOS."));
      setState("error");
      return;
    }

    try {
      const { default: AgoraRTC } = await import("agora-rtc-sdk-ng");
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
        if (renewed.data?.data?.token) await client.renewToken(renewed.data.data.token);
      });
      client.on("connection-state-change", (current, _previous, reason) => {
        if (current === "DISCONNECTED" && clientRef.current === client && reason !== "LEAVE") {
          clientRef.current = null;
          setError(`Audio connection lost (${reason ?? "unknown reason"}).`);
          setState("error");
          setSpeakers(0);
        }
      });

      await client.join(credentials.app_id, credentials.channel_name, credentials.token, credentials.uid);
      if (clientRef.current !== client) {
        await client.leave().catch(() => undefined);
        return;
      }
      setState("listening");
    } catch (joinError) {
      await leave();
      setError(errorMessage(joinError, "Couldn't connect to the SOS audio channel."));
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
