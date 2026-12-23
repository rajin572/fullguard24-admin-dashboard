import { useEffect } from "react";
import { Navigate } from "react-router-dom";
import { toast } from "sonner";
import Loading from "@/Components/ui/CustomUi/Loading";
import { Button } from "@/Components/ui/button";
import useUserData from "@/hooks/useUserData";
import { useAppDispatch } from "@/redux/hooks";
import { baseApi } from "@/redux/api/baseApi";
import { clearAuthTokens, getAccessToken, isAdminUser } from "@/utils/authSession";

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const dispatch = useAppDispatch();
  const { user, isLoading, error, refetch } = useUserData();
  const hasToken = !!getAccessToken();

  const errorStatus = error && "status" in error ? error.status : undefined;
  const sessionRejected = errorStatus === 401 || errorStatus === 403;
  const notAdmin = !!user && !isAdminUser(user);
  const mustLeave = hasToken && (sessionRejected || notAdmin);

  useEffect(() => {
    if (!mustLeave) return;
    if (notAdmin) toast.error("Access denied. Admin accounts only.");
    clearAuthTokens();
    dispatch(baseApi.util.resetApiState());
  }, [mustLeave, notAdmin, dispatch]);

  if (!hasToken || mustLeave) return <Navigate to="/sign-in" replace />;
  if (isLoading || !user) {
    if (error) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-background-color text-base-color">
          <p className="text-sm text-base-color/60">We couldn't load your session.</p>
          <Button variant="secondary" onClick={() => refetch()}>
            Retry
          </Button>
        </div>
      );
    }
    return <Loading />;
  }

  return <>{children}</>;
}

export default ProtectedRoute;
