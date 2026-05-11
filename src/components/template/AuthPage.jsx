// Hooks
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
// Toast
import toast from "react-hot-toast";
// Modules
import Loader from "../modules/Loader";
// Utils
import { authHandler } from "../../utils/common";

const AuthPage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const { message, error } = authHandler();

    if (error) {
      toast.error(message);
      navigate("/sign-in");
    } else navigate("/");
  }, []);

  return (
    <div className="flex justify-center items-center h-80">
      <Loader />
      <p>در حال انتقال به حساب کاربری ...</p>
    </div>
  );
};

export default AuthPage;
