import { useEffect, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "./firebase";
import Login from "./Login";
import SignUp from "./SignUp";
import GoogleLogin from "./GoogleLogin";

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
    if (currentUser && currentUser.emailVerified) {
      setUser(currentUser);
    } else {
      setUser(null); // treat as not logged in
    }
    setLoading(false);
  });
  return () => unsubscribe();
}, []);


  if (loading) {
    return <p>Loading ...</p>;
  }

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      {user ? (
        // Show Dashboard when logged in
        <Dashboard user={user} />
      ) : (
        // Show login/sign-up when not logged in
        <AuthForms />
      )}
    </div>
  );
}

// Dashboard Component
function Dashboard({ user }) {
  return (
    <div>
      <h1>Welcome {user.displayName || user.email}</h1>
      <button onClick={() => signOut(auth)}>Log Out</button>
    </div>
  );
}

// Combined Auth Forms
function AuthForms() {
  return (
    <div>
      <h2>Login</h2>
      <Login />
      <hr />
      <h2>Sign Up</h2>
      <SignUp />
      <hr />
      <h3>Or</h3>
      <h2>Login with Google</h2>
       <GoogleLogin />
    </div>
  );
}
