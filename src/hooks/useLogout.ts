import { useNavigate } from "react-router-dom";
import { useAppDispatch } from "@/redux/hooks";
import { baseApi } from "@/redux/api/baseApi";
import { useLogoutMutation } from "@/redux/features/auth/authApi";
import { clearAuthTokens } from "@/utils/authSession";
import tryCatchWrapper from "@/utils/tryCatchWrapper";

const useLogout = () => {
  const [logout] = useLogoutMutation();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  return async () => {
    await tryCatchWrapper(logout, undefined, { showToast: false });
    clearAuthTokens();
    dispatch(baseApi.util.resetApiState());
    navigate("/sign-in", { replace: true });
  };
};

export default useLogout;
