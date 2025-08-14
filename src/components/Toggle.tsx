import { useState } from "react";
import Home from "./Home";
import Clock from "./Clock";
import Digit from "./Digit";
import { IoHomeSharp } from "react-icons/io5";
import { FaClock } from "react-icons/fa";
import { MdSmartToy } from "react-icons/md";
import { TbNumber } from "react-icons/tb";
import Fun from "./Fun";

const Toggle = () => {
  const [clicked, setClicked] = useState(0);
  const opt = [<IoHomeSharp />, <FaClock />, <TbNumber />, <MdSmartToy />];
  return (
    <div>
      <div className="absolute top-[50%] left-5 flex justify-center items-center flex-col gap-y-9">
        {opt.map((d, id) => {
          return (
            <button
              key={id}
              type="button"
              onClick={() => setClicked(id)}
              className="text-gray-900 bg-gradient-to-r from-red-200 via-red-300 to-yellow-200 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-red-100 dark:focus:ring-red-400 rounded text-center flex justify-center items-center text-4xl cursor-pointer w-36 h-12 z-30"
            >
              {d}
            </button>
            // <div className="g">{d}</div>
          );
        })}
      </div>
      <div className="w-full min-h-screen flex justify-center items-center">
        {clicked === 0 ? (
          <Home />
        ) : clicked === 1 ? (
          <div className=" scale-1300">
            <Clock />
          </div>
        ) : clicked === 2 ? (
          <Digit num={5} />
        ) : clicked === 3 ? (
          <Fun />
        ) : (
          ""
        )}
      </div>
    </div>
  );
};

export default Toggle;
