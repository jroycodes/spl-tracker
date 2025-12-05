function CustomInput({ id, value, onChange, placeholder }) {
  return (
    <input
      id={id}
      type="number"
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="
        text-[hsl(183,100%,15%)]
        bg-[hsl(189,41%,97%)]
        max-w-[76%]
        text-center
        text-xl
        px-8
        py-2
        border-none
        rounded
        focus:outline-none
        focus:shadow-[0_0_1rem_hsl(172,67%,45%)]
        transition
      "
    />
  );
}

export default CustomInput;
