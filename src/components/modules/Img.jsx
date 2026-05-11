const Img = ({ img, width }) => {
  return <img className={`${width ?? width}`} src={img} alt="icon" />;
};

export default Img;
