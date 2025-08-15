import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "./firebase";

function GoogleLogin() {
  const handleGoogle = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      alert("Signed in with Google!");
    } catch (err) {
      alert(err.message);
    }
  };

  return <button onClick={handleGoogle}>Continue with Google</button>;
}

export default GoogleLogin;
