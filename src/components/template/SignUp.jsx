// Hook
import { useState } from "react";
// Link
import { Link, useNavigate } from "react-router-dom";
// Constant
import { inputs } from "../../utils/constants";
// Modules
import Form from "../modules/Form";
import Input from "../modules/Input";
import Button from "../modules/Button";
// Config
import { api } from "../../utils/config";
// Toast
import toast from "react-hot-toast";
// Axios
import axios from "axios";
// Shared
import Logo from "../shared/Logo";

const SignUp = () => {
  const navigate = useNavigate();
  const [register, setRegister] = useState({
    username: "",
    password: "",
    confirmPassword: "",
  });

  const clickHandler = async (e) => {
    e.preventDefault();

    try {
      const { username, password, confirmPassword } = register;

      if (!username || !password) {
        toast.error("اطلاعات ارسال شده صحیح نمی باشد!");
        return;
      }

      if (password !== confirmPassword) {
        toast.error("رمز عبور مطابقت ندارد!");
        return;
      }

      await axios.post(api("/auth/register"), {
        username,
        password,
      });

      toast.success("ثبت نام با موفیقت انجام شد");
      navigate("/sign-in");
    } catch (error) {
      const serverMsg = error.response?.data?.message;

      if (serverMsg === "User already exists") {
        toast.error("این کاربر قبلاً ثبت نام کرده است!");
        return;
      }

      toast.error("خطایی رخ داده است");
    }
  };

  const changeHandler = (e) => {
    setRegister((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };
  return (
    <div className="h-[100vh] flex flex-col justify-center items-center">
      <Form changeHandler={changeHandler}>
        <section className="space-y-2">
          <Logo />
          <h1 className="font-semibold">فرم ثبت نام</h1>
        </section>
        <section className="space-y-4 w-full">
          {inputs.map((ipt) => (
            <Input key={ipt.id} placeholder={ipt.placeholder} name={ipt.name} />
          ))}
        </section>
        <section className="flex flex-col space-y-2 w-full">
          <Button clickHandler={clickHandler} text="ثبت نام" />
          <Link
            to="/sign-in"
            className="w-full text-[var(--blue)] font-semibold text-right"
          >
            حساب کاربری دارید؟
          </Link>
        </section>
      </Form>
    </div>
  );
};

export default SignUp;
