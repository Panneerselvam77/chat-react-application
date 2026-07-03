import { useSelector } from "react-redux";

export function useAuthSession() {
  const { currentUser, status, error } = useSelector((state) => state.auth);
  return {
    user: currentUser,
    isAuthenticated: Boolean(currentUser),
    status,
    error,
  };
}
