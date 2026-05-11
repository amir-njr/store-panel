// Hook
import { useState } from "react";
// Constants
import { modalInputs } from "../../utils/constants";
// Modules
import Button from "./Button";
import Form from "./Form";
import Input from "./Input";
import Img from "./Img";
// Axios
import axios from "axios";
// Toast
import toast from "react-hot-toast";
// Config
import { api } from "../../utils/config";
// Hook
import { useNavigate } from "react-router-dom";
// Icons
import close from "../../assets/svg/Close.svg";

const Modal = ({ setModal, type, id, setDeleteAllBtn, products }) => {
  const navigate = useNavigate();
  const [modalData, setModalData] = useState({
    name: "",
    price: "",
    quantity: "",
  });

  const changeHandler = (e) => {
    setModalData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const clickHandler = async (e, payload) => {
    e.preventDefault();

    try {
      const { name, price, quantity } = modalData;
      if (payload === "create") {
        if (!name || !price || !quantity) {
          toast.error("اطلاعات ارسال شده صحیح نمی باشد!");
          return;
        }

        if (name.length < 4 || name.length > 20) {
          toast.error(
            "تعداد کاراکتر نام کمتر از 4 کاراکتر یا بیشتر از 20 کاراکتر می باشد!",
          );
          return;
        }

        await axios.post(api("/products"), modalData);
        toast.success("محصول با موفقیت ایجاد شد");
        setModal(false);
      }

      // ===========================================================================================
      // ===================================== Second Section ======================================
      // ===========================================================================================
      else if (payload === "edit") {
        if (!name || !price || !quantity) {
          toast.error("اطلاعات ارسال شده صحیح نمی باشد!");
          return;
        }
        if (name.length < 4 || name.length > 20) {
          toast.error(
            "تعداد کاراکتر نام کمتر از 4 کاراکتر یا بیشتر از 20 کاراکتر می باشد!",
          );
          return;
        }
        if (price.length > 12 || quantity.length > 12) {
          toast.error("تعداد ارقام بیش از 12 رقم می باشد!");
          return;
        }

        await axios.put(api(`/products/${id}`), modalData);
        toast.success("محصول با موفیقت ویرایش شد");
        setModal(false);
      }

      // ===========================================================================================
      // ===================================== Second Section ======================================
      // ===========================================================================================
      else if (payload === "delete") {
        await axios.delete(api(`/products/${id}`));
        toast.success("محصول با موفیقت حذف شد");
        setModal(false);
      }

      // ===========================================================================================
      // ===================================== Second Section ======================================
      // ===========================================================================================
      else if (payload === "delete-all") {
        let ids = [];
        ids.push(...products?.data?.map((i) => i.id));

        await axios.delete(api("/products"), {
          data: { ids },
        });
        toast.success("تمام محصولات با موفقیت حذف شدند");
        setModal(false);
        setDeleteAllBtn(false);
      }
    } catch (error) {
      const serverMsg = error.response?.data?.message;

      if (serverMsg === "Invalid or expired token") {
        toast.error("لطفا وارد اکانت شوید!");
        localStorage.setItem("token", "");
        navigate("/sign-in");
        return;
      }
      toast.error(serverMsg);
      return;
    }
  };

  return (
    <div className="flex justify-center items-center bg-black/50 fixed inset-0">
      {type === "create" ? (
        <Form changeHandler={changeHandler}>
          <div className="flex flex-col items-center gap-10 w-full">
            <h1>ایجاد محصول جدید</h1>
            <section className="space-y-6 w-full">
              {modalInputs.map((ipt) => (
                <Input
                  key={ipt.id}
                  type="withLabel"
                  label={ipt.placeholder}
                  placeholder={ipt.placeholder}
                  name={ipt.name}
                />
              ))}
            </section>

            <section className="flex gap-4 w-full">
              <Button
                clickHandler={(e) => clickHandler(e, "create")}
                basis="basis-1/2"
                color="bg-[var(--blue)]"
                text="ایجاد"
              />
              <Button
                clickHandler={() =>
                  setModal((prev) => ({ ...prev, show: false }))
                }
                basis="basis-1/2"
                color="bg-gray-400"
                text="انصراف"
              />
            </section>
          </div>
        </Form>
      ) : type === "edit" ? (
        <Form changeHandler={changeHandler}>
          <div className="flex flex-col items-center gap-10 w-full">
            <h1>ویرایش اطلاعات</h1>
            <section className="space-y-6 w-full">
              {modalInputs.map((ipt) => (
                <Input
                  key={ipt.id}
                  type="withLabel"
                  label={ipt.placeholder}
                  placeholder={ipt.placeholder}
                  name={ipt.name}
                />
              ))}
            </section>

            <section className="flex gap-4 w-full">
              <Button
                clickHandler={(e) => clickHandler(e, "edit")}
                basis="basis-1/2"
                color="bg-[var(--blue)]"
                text="ثبت اطلاعات جدید"
              />
              <Button
                clickHandler={() =>
                  setModal((prev) => ({ ...prev, show: false }))
                }
                basis="basis-1/2"
                color="bg-gray-400"
                text="انصراف"
              />
            </section>
          </div>
        </Form>
      ) : type === "delete-all" ? (
        <Form>
          <div className="flex flex-col items-center gap-10 w-full">
            <Img img={close} />
            <h1>آیا مایل به حذف تمام محصولات هستید؟</h1>

            <section className="flex gap-4 w-full">
              <Button
                clickHandler={(e) => clickHandler(e, "delete-all")}
                basis="basis-1/2"
                color="bg-[var(--red)]"
                text="حذف همه"
              />
              <Button
                clickHandler={() =>
                  setModal(
                    (prev) => ({ ...prev, show: false }),
                    setDeleteAllBtn(false),
                  )
                }
                basis="basis-1/2"
                color="bg-gray-400"
                text="لغو"
              />
            </section>
          </div>
        </Form>
      ) : (
        <Form>
          <div className="flex flex-col items-center gap-10 w-full">
            <Img img={close} />
            <h1>آیا از حذف محصول مطمئن هستید؟</h1>

            <section className="flex gap-4 w-full">
              <Button
                clickHandler={(e) => clickHandler(e, "delete")}
                basis="basis-1/2"
                color="bg-[var(--red)]"
                text="حذف"
              />
              <Button
                clickHandler={() =>
                  setModal((prev) => ({ ...prev, show: false }))
                }
                basis="basis-1/2"
                color="bg-gray-400"
                text="لغو"
              />
            </section>
          </div>
        </Form>
      )}
    </div>
  );
};

export default Modal;
