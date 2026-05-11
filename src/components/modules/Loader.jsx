import { RotatingLines } from "react-loader-spinner";

const Loader = () => {
  return (
    <RotatingLines
      height="50"
      width="50"
      radius="9"
      color="#55a3f0"
      strokeWidth={5}
      ariaLabel="three-dots-loading"
      wrapperStyle={{ margin: "20px" }}
      visible={true}
    />
  );
};

export default Loader;
