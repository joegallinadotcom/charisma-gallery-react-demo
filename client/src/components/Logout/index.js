import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { logout } from "../../utils/auth";

export default function Logout() {
  const navigate = useNavigate();

  useEffect(() => {
    logout();
    const timer = setTimeout(() => {
      navigate("/");
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <center>
      <h1>You've been logged out.</h1>
    </center>
  );
}
