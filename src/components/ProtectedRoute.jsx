import { useAuth } from '../contexts/AuthContext.jsx';
import Login from '../pages/Login.jsx';

export default function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Login />;
  }

  return <>{children}</>;
}
