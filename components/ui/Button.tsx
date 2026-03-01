type ButtonProps = {
  disabled?: boolean;
  type: "submit" | "reset" | "button" | undefined;
  fullWidth?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
};

const Button = ({
  disabled,
  type,
  fullWidth,
  onClick,
  children,
}: ButtonProps) => {
  return (
    <button
      type={type}
      className={`btn ${fullWidth ? "btn-block" : ""} btn-primary text-white`}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

export default Button;
