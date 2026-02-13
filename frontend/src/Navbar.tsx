import React from "react";
import type { BtnDetails } from "./App";

type Button = {
  button: BtnDetails;
};

const Navbar: React.FC<Button> = (props) => {
  return (
    <div className="bg-red-400  ">
      <h1 className="text-4xl font-bold text-red-500">
        <button
          className={`${props.button.click ? "text-white" : "text-blue-600"}`}
        >
          Count {props.button.count}
        </button>
      </h1>
    </div>
  );
};

export default Navbar;
