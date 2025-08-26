import "./style.css";

const Input = ({
  placeholder,
  type = "text",
  onChange,
  value,
  name,
  className,
}) => {
  return (
    <input
      type={type}
      placeholder={placeholder}
      onChange={onChange}
      value={value}
      name={name}
      className={`custom-input ${className}`}
    />
  );
};

export default Input;
