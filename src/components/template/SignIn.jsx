// Hook
import { useState } from "react";
// Link
import { Link, useNavigate } from "react-router-dom";
// Constants
import { inputs } from "../../utils/constants";
// Modules
import Form from "../modules/Form";
import Input from "../modules/Input";
import Button from "../modules/Button";
// Toast
import toast from "react-hot-toast";
// Config
import { api } from "../../utils/config";
// Axios
import axios from "axios";
// Shared
import Logo from "../shared/Logo";

const SignIn = () => {
  const navigate = useNavigate();
  const [login, setLogin] = useState({
    username: "",
    password: "",
  });
  const clickHandler = async (e) => {
    try {
      e.preventDefault();
      const { username, password } = login;
      if (!username || !password) {
        toast.error("نام کاربری یا رمز عبور صحیح نمی باشد!");
        return;
      }

      const res = await axios.post(api("/auth/login"), login);

      if (res?.data?.token) {
        localStorage.setItem("token", res?.data?.token);
        toast.success("ورود انجام شد");
        navigate("/auth");
      }
    } catch (error) {
      const serverMsg = error.response?.data?.message;

      if (serverMsg === "Invalid credentials") {
        toast.error("نام کاربری یا رمز عبور صحیح نمی باشد!");
        return;
      }

      toast.error("خطایی رخ داده است");
    }
  };
  const changeHandler = (e) => {
    setLogin((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="h-[100vh] flex flex-col justify-center items-center">
      <Form changeHandler={changeHandler}>
        <section className="space-y-2">
          <Logo />
          <h1 className="font-semibold">فرم ورود</h1>
        </section>
        <section className="space-y-4 w-full">
          {inputs.slice(0, 2).map((ipt) => (
            <Input key={ipt.id} placeholder={ipt.placeholder} name={ipt.name} />
          ))}
        </section>
        <section className="flex flex-col space-y-2 w-full">
          <Button clickHandler={clickHandler} text="ورود" />
          <Link
            to="/sign-up"
            className="w-full text-[var(--blue)] font-semibold text-right"
          >
            ایجاد حساب کاربری دارید!
          </Link>
        </section>
      </Form>
    </div>
  );
};

export default SignIn;
