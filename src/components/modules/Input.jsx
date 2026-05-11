const Input = ({ placeholder, name, type = "", label = "" }) => {
  return (
    <>
      {type === "withLabel" ? (
        <div className="flex flex-col gap-2">
          <label>{label}</label>
          <input
            className="bg-[var(--gray)] w-full p-2 focus:outline-none rounded-md"
            placeholder={placeholder}
            name={name}
          />
        </div>
      ) : (
        <input
          className="bg-[var(--gray)] w-full p-2 focus:outline-none rounded-md"
          placeholder={placeholder}
          name={name}
        />
      )}
    </>
  );
};

export default Input;
