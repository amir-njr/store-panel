const Button = ({
  text,
  color = false,
  clickHandler,
  basis,
  cursor = false,
}) => {
  return (
    <button
      onClick={cursor ? null : clickHandler}
      className={`${color ?? color} ${basis ?? basis} ${cursor ? " cursor-not-allowed" : "cursor-pointer"} bg-[var(--blue)] text-white p-2 rounded-md`}
    >
      {text}
    </button>
  );
};

export default Button;
