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
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 text-gray-700">
        <div className="flex flex-col items-center gap-4">
          <div className="h-12 w-12 rounded-full border-4 border-gray-200 border-t-blue-600 animate-spin" />
          <p className="text-sm">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 antialiased">
      <div className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        {user ? <Dashboard user={user} /> : <AuthForms />}
      </div>
    </div>
  );
}

// Dashboard Component
function Dashboard({ user }) {
  return (
    <div className="mx-auto max-w-2xl">
      <div className="rounded-2xl bg-white shadow-sm ring-1 ring-gray-900/5">
        <div className="border-b border-gray-100 px-6 py-5">
          <h1 className="text-xl font-semibold tracking-tight text-gray-900">
            Welcome{" "}
            <span className="text-blue-700">
              {user.displayName || user.email}
            </span>
          </h1>
        </div>
        <div className="px-6 py-6">
          <p className="mb-6 text-sm text-gray-600">
            You are logged in. Use the button below to sign out.
          </p>
          <button
            onClick={() => signOut(auth)}
            className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-100"
          >
            Log Out
          </button>
        </div>
      </div>
    </div>
  );
}

// Combined Auth Forms
function AuthForms() {
  return (
    <div className="mx-auto max-w-md">
      <div className="rounded-2xl bg-white shadow-sm ring-1 ring-gray-900/5">
        <div className="px-6 pt-6">
          <h2 className="text-2xl font-semibold tracking-tight text-gray-900">
            Welcome back
          </h2>
          <p className="mt-1 text-sm text-gray-600">
            Log in to your account or create a new one.
          </p>
        </div>

        <div className="px-6 py-6">
          <div className="space-y-8">
            <section>
              <h3 className="mb-3 text-sm font-medium text-gray-900">Login</h3>
              <Login />
            </section>

            <div className="border-t border-gray-100" />

            <section>
              <h3 className="mb-3 text-sm font-medium text-gray-900">Sign Up</h3>
              <SignUp />
            </section>

            <div className="border-t border-gray-100" />

            <section>
              <h3 className="mb-3 text-sm font-medium text-gray-900">Or continue with</h3>
              <GoogleLogin />
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
