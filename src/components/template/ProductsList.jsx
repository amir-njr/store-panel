// Hooks
import { useEffect, useState } from "react";
// Config
import { api } from "../../utils/config";
// Modules
import ProCard from "../modules/ProCard";
import Modal from "../modules/Modal";
import Button from "../modules/Button";
import Img from "../modules/Img";
import Warning from "../modules/Warning";
// Hook
import { useNavigate } from "react-router-dom";
import { useSearchParams } from "react-router-dom";
// Icons
import setting from "../../assets/svg/setting-3.svg";
import search from "../../assets/svg/search-normal.svg";
import amir from "../../assets/img/amir.png";
import Pagination from "../modules/Pagination";
// Axios
import axios from "axios";
// Icons
import { TbListCheck } from "react-icons/tb";
import { CgTrashEmpty } from "react-icons/cg";
// Toast
import toast from "react-hot-toast";
// Utils
import { authHandler } from "../../utils/common";

const ProductsList = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [searchParams, setSearchParams] = useSearchParams([]);
  const [userName, setUserName] = useState("");
  const [deleteAllBtn, setDeleteAllBtn] = useState(false);
  const [modal, setModal] = useState({
    show: false,
    type: "",
  });

  useEffect(() => {
    const { message, error, name } = authHandler();

    if (error) {
      toast.error(message);
      navigate("/sign-in");
    } else setUserName(name);

    try {
      fetch(api(`/products`))
        .then((res) => res.json())
        .then((data) => setProducts(data));
    } catch (error) {
      console.log(error);
      navigate("/sign-in");
    }
  }, []);

  const { data: proList, totalProducts } = products || [];

  const paginationHandler = async (num) => {
    const res = await axios.get(api(`/products?page=${num}&limit=10`));
    setSearchParams(`page=${num}&limit=10`);
    setProducts(res?.data);
  };
  const deleteAllHandler = () => {
    setModal((prev) => ({ ...prev, show: true, type: "delete-all" }));
  };

  return (
    <div className="container py-10 space-y-15">
      <section className="border border-[var(--light-gray)] bg-white p-2 rounded-xl flex justify-between bg-white">
        <div className="flex items-center gap-2">
          <Img img={search} />
          <input placeholder="جستو جوی کالا" className=" focus:outline-none" />
        </div>

        <div className="flex gap-2 items-center border-r-1 pr-3 border-[var(--light-gray)]">
          <div className="rounded-full w-15 h-15 border overflow-hidden">
            <Img img={amir} />
          </div>
          <div>
            <h1>{userName}</h1>
            <span className="text-sm">مدیر</span>
          </div>
        </div>
      </section>

      {/* ================================================================================================== */}

      <section className="space-y-5">
        <section className="flex justify-between items-center">
          <div className="flex gap-2">
            <Img img={setting} />
            <h1>مدیریت کالا</h1>
          </div>

          <div className="flex space-x-8">
            <div className="space-x-2">
              <span> تعداد محصولات:</span> <span>{proList?.length ?? 0}</span>
            </div>
            <div className="space-x-2">
              <span> تعداد کل:</span>
              <span>{totalProducts ?? 0}</span>
            </div>
          </div>

          <div>
            {deleteAllBtn ? (
              <Button
                clickHandler={deleteAllHandler}
                text={<CgTrashEmpty className="text-xl" />}
              />
            ) : (
              <Button
                cursor={!proList?.length && true}
                color={!proList?.length && "bg-gray-300"}
                clickHandler={() => setDeleteAllBtn(true)}
                text={<TbListCheck className="text-xl" />}
              />
            )}
          </div>
          <Button
            text="افزودن محصول"
            clickHandler={() => setModal({ show: true, type: "create" })}
          />
        </section>

        {/* ================================================================================================== */}

        <section className="bg-white rounded-xl overflow-hidden border border-[var(--light-gray)]">
          <div className="flex p-5 bg-[var(--dark-gray)]">
            <span className="basis-3/12">نام کالا</span>
            <span className="basis-3/12">موجودی</span>
            <span className="basis-3/12">قیمت</span>
            <span className="basis-3/12">شناسه کالا</span>
            <span className="basis-3/12"></span>
          </div>

          <div className="h-80 overflow-y-scroll">
            {proList?.length ? (
              proList?.map((pro) => (
                <ProCard
                  key={pro.id}
                  name={pro.name}
                  price={pro.price}
                  quantity={pro.quantity}
                  id={pro.id}
                  setModal={setModal}
                  deleteAllBtn={deleteAllBtn}
                />
              ))
            ) : (
              <Warning text="هنوز داده ای وجود ندارد!" />
            )}
          </div>
        </section>
      </section>

      <section className="bg-white w-full flex justify-center gap-8 rounded-xl py-2">
        <Pagination
          searchParams={searchParams}
          clickHandler={paginationHandler}
          num="1"
        />
        <Pagination
          searchParams={searchParams}
          clickHandler={paginationHandler}
          num="2"
        />
        <Pagination
          searchParams={searchParams}
          clickHandler={paginationHandler}
          num="3"
        />
      </section>

      {modal?.show && (
        <Modal
          setModal={setModal}
          type={modal?.type}
          id={modal?.proId}
          setDeleteAllBtn={setDeleteAllBtn}
          products={products}
        />
      )}
    </div>
  );
};

export default ProductsList;
