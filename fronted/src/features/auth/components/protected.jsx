import { useAuth } from "../hooks/useAuth.js";
import { Navigate } from "react-router";

const Protected = ({ children }) => {
  const { user, loading } = useAuth();

  // Step 1: Wait until authentication check is complete
  if (loading) {
    return (
      <main>
        <h1>Loading...</h1>
      </main>
    );
  }

  // Step 2: If user is not logged in, redirect to Login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Step 3: If user is logged in, show the protected page
  return children;
};

export default Protected;
