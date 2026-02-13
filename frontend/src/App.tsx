import { useState } from "react";
import Navbar from "./Navbar";

export type BtnDetails = {
  count: number;
  click: boolean;
};

const btnDetails: BtnDetails = {
  count: 0,
  click: false,
};

function App() {
  const [button, setButton] = useState<BtnDetails>(btnDetails);

  const btnInc = (): void => {
    setButton((bnt) => {
      return {
        count: bnt.count + 1,
        click: !bnt.click,
      };
    });
  };
  return (
    <div className="h-screen flex items-center justify-center bg-black">
      <h1 className="text-4xl font-bold text-red-500">
        <button
          className={`${button.click ? "text-white" : "text-blue-600"}`}
          onClick={btnInc}
        >
          Count {button.count}
        </button>
      </h1>
      <Navbar button={button} />
    </div>
  );
}

export default App;
