import "./style.css";

const Button = ({ child, type, onClick, className }) => {
  return (
    <button type={type} className={`custom-btn ${className}`} onClick={onClick}>
      {child}
    </button>
  );
};

export default Button;
