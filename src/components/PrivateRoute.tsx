import { Navigate } from "react-router-dom";

interface PrivateRouteProps {
  user: any;
  children: React.ReactNode;
}

export default function PrivateRoute({ user, children }: PrivateRouteProps) {
  return user ? <>{children}</> : <Navigate to="/login" />;
}
