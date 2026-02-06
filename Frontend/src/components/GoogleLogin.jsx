import { useNavigate } from "react-router-dom";
import { useGoogleLogin } from "@react-oauth/google";
import axios from "axios";

function GoogleLogin() {
  const Navigate = useNavigate();

  const googleLoginHandler = async (authResponse) => {
    try {
      if (authResponse) {
        const code = authResponse.code;
        const response = await axios.post(
          `${import.meta.env.VITE_BACKEND_URL}/api/auth/google-login`,
          { code },
          { withCredentials: true }
        );

        if (response.status === 200) {
          const userData = response.data?.user;
          localStorage.setItem("user", JSON.stringify(userData));
          Navigate("/dashboard");
        }
      }
    } catch (error) {
      throw new Error(error);
    }
  };

  const googleLoginAuth = useGoogleLogin({
    onSuccess: googleLoginHandler,
    onError: googleLoginHandler,
    flow: "code-auth",
  });
  return (
    <div>
      <div
        style={{
          display: "flex",
          backgroundColor: "#1a1a1a",
          borderRadius: "5px",
          padding: "1opx",
        }}
      >
        <img
          width="48"
          height="48"
          src="https://img.icons8.com/color/48/google-logo.png"
          alt="google-logo"
        />
        <button onClick={googleLoginAuth}>Google Login google</button>
      </div>
    </div>
  );
}

export default GoogleLogin;
