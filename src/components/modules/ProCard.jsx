import { shorter } from "../../utils/common";
// Modules
import Img from "./Img";
// Icons
import trash from "../../assets/svg/trash.svg";
import edit from "../../assets/svg/edit.svg";
import { BiSolidCheckSquare } from "react-icons/bi";

const ProCard = ({ name, price, quantity, id, setModal, deleteAllBtn }) => {
  return (
    <div className="flex p-5 border-b border-[var(--light-gray)] relative">
      <BiSolidCheckSquare
        className={`${deleteAllBtn ? "block" : "hidden"} absolute right-1 bottom-5 text-sky-500 text-xl`}
      />

      <span className="basis-3/12 pr-1.5">{name}</span>
      <span className="basis-3/12">{quantity}</span>
      <span className="basis-3/12">{price} هزار تومان</span>
      <span className="basis-3/12">{shorter(id)}</span>
      <span className="basis-3/12 space-x-4 flex justify-center">
        <button
          onClick={() => setModal({ show: true, type: "edit", proId: id })}
        >
          <Img img={edit} />
        </button>
        <button
          onClick={() => setModal({ show: true, type: "delete", proId: id })}
        >
          <Img img={trash} />
        </button>
      </span>
    </div>
  );
};

export default ProCard;
