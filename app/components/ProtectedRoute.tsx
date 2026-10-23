import LoadError from "~/components/LoadError";
import { useAuth } from "~/stores/useAuth";
import { Navigate, useLocation } from "react-router";
import { useEffect, useState } from "react";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const { user, token, isVerifying, verifyFailed, verifyToken } = useAuth();
  const location = useLocation();
  const [signInState] = useState(() => ({
    ...location.state,
    from: location.pathname,
  }));
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (!isVerifying) {
      setIsReady(true);
    }
  }, [isVerifying]);

  if (isReady && !isVerifying && token && !user && verifyFailed) {
    return (
      <div className="flex min-h-screen items-center justify-center p-4">
        <LoadError
          title="We could not load your account"
          onRetry={() => verifyToken(token)}
        />
      </div>
    );
  }

  if (isVerifying || !isReady || (token && !user)) {
    return (
      <div className="flex min-h-screen items-center justify-center p-4">
        <p role="status" className="text-lg text-muted-foreground">
          Loading your account...
        </p>
      </div>
    );
  }

  if (!token || !user) {
    return <Navigate to="/auth/signin" replace state={signInState} />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
