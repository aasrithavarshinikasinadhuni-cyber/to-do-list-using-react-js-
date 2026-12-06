import { useContext, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { FcGoogle } from "react-icons/fc";
import { AuthContext } from "../context/AuthContextValue";
import Button from "../atom/Button";

const CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID;
const GOOGLE_SCRIPT = "https://accounts.google.com/gsi/client";

function loadGoogleScript() {
  if (window.google?.accounts?.id) {
    return Promise.resolve();
  }

  return new Promise((resolve, reject) => {
    let script = document.querySelector(`script[src="${GOOGLE_SCRIPT}"]`);

    if (!script) {
      script = document.createElement("script");
      script.src = GOOGLE_SCRIPT;
      script.async = true;
      document.head.appendChild(script);
    }

    script.addEventListener("load", resolve);
    script.addEventListener("error", reject);
  });
}

function GoogleLoginButton() {
  const buttonRef = useRef(null);
  const navigate = useNavigate();
  const { loginWithGoogle } = useContext(AuthContext);

  useEffect(() => {
    if (!CLIENT_ID) {
      return;
    }

    let cancelled = false;

    loadGoogleScript()
      .then(() => {
        if (cancelled || !buttonRef.current) {
          return;
        }

        window.google.accounts.id.initialize({
          client_id: CLIENT_ID,
          callback: ({ credential }) => {
            if (loginWithGoogle(credential)) {
              toast.success("Signed in with Google");
              navigate("/welcome");
            } else {
              toast.error("Google sign-in failed. Try again.");
            }
          },
        });

        window.google.accounts.id.renderButton(buttonRef.current, {
          theme: "outline",
          size: "large",
          text: "continue_with",
          shape: "rectangular",
          width: 360,
        });
      })
      .catch(() => toast.error("Could not load Google sign-in."));

    return () => {
      cancelled = true;
    };
  }, [loginWithGoogle, navigate]);

  if (!CLIENT_ID) {
    return (
      <Button
        className="google-button"
        icon={<FcGoogle size={20} />}
        text="Continue with Google"
        onClick={() =>
          toast.info("Google sign-in needs a client ID. See .env.example.")
        }
      />
    );
  }

  return <div ref={buttonRef} className="google-button-slot" />;
}

export default GoogleLoginButton;
