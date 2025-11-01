import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
}

const Button: React.FC<ButtonProps> = ({ children, variant = "primary", ...props }) => {
  const base = "px-4 py-2 rounded font-semibold transition";
  const styles = {
    primary: `${base} bg-blue-600 text-white hover:bg-blue-700`,
    secondary: `${base} bg-gray-200 text-gray-700 hover:bg-gray-300`,
  };
  return (
    <button className={styles[variant]} {...props}>
      {children}
    </button>
  );
};

export default Button;
