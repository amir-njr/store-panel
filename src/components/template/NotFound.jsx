import Img from "../modules/Img";
import notfound from "../../assets/svg/404-error.svg";

const NotFound = () => {
  return <div className="border h-[100vh] flex justify-center items-center">
    <Img img={notfound} width="w-[40%]" />
  </div>;
};

export default NotFound;
