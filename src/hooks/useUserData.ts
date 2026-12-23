import { useGetMeQuery } from "@/redux/features/auth/authApi";
import { getAccessToken } from "@/utils/authSession";
import { IAuthUser } from "@/types";

const useUserData = () => {
  const query = useGetMeQuery(undefined, { skip: !getAccessToken() });
  const user: IAuthUser | null = query.data?.data ?? null;
  return { ...query, user };
};

export default useUserData;
