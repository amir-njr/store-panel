const Form = ({ children, changeHandler }) => {
  return (
    <form
      onChange={changeHandler}
      className="bg-white p-10 rounded-4xl border border-[var(--light-gray)] flex flex-col items-center gap-10 w-[25%]"
    >
      {children}
    </form>
  );
};

export default Form;
