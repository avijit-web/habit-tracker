import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

function Button(props: ButtonProps) {
  return (
    <button
      className="bg-violet-600 hover:bg-violet-500 transition-colors  text-white font-bold py-2 px-4 rounded disabled:opacity-30 disabled:cursor-not-allowed"
      onClick={props.onClick}
      disabled={props.disabled}
    >
      {props.children}
    </button>
  );
}

export default Button;
