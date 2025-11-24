import "./style.css";
import Input from "../Input";
import TextArea from "../TextArea";

const FormItems = ({
  element = "input",
  name,
  placeholder,
  onChange,
  value,
  type,
  className,
}) => {
  let component = <></>;

  if (element == "input") {
    return (component = (
      <Input
        name={name}
        onChange={onChange}
        value={value}
        placeholder={placeholder}
        type={type}
        className={className}
      ></Input>
    ));
  }
  if (element == "textarea") {
    return (component = (
      <TextArea
        name={name}
        onChange={onChange}
        value={value}
        placeholder={placeholder}
        type={type}
        className={className}
      ></TextArea>
    ));
  }

  return { component };
};

export default FormItems;
