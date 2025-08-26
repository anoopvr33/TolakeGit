import "./style.css";

const TextArea = ({
  placeholder,
  type = "text",
  onChange,
  value,
  name,
  className,
}) => {
  return (
    <textarea
      type={type}
      placeholder={placeholder}
      onChange={onChange}
      value={value}
      name={name}
      className={`custom-text ${className}`}
    />
  );
};

export default TextArea;
