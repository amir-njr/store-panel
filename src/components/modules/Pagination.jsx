const Pagination = ({ num, clickHandler, searchParams }) => {
  const page = searchParams.get("page");

  return (
    <button
      onClick={() => clickHandler(num)}
      className={`${num === page ? "bg-(--blue) text-white border-(--blue)" : "border-gray-300"} w-8 h-8 rounded-full border flex justify-center items-center`}
    >
      {num}
    </button>
  );
};

export default Pagination;
