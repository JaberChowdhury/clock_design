import { useState } from "react";
import { HiPlus } from "react-icons/hi";
import { FaMinus } from "react-icons/fa6";

import Digit from "./Digit";

const Fun = () => {
  const [c, cin] = useState(0);
  const val = c.toString().split("").map(Number);
  return (
    <div>
      <div className="w-full flex justify-center items-center gap-3">
        <button
          onClick={() => cin((a) => a - 1)}
          type="button"
          className="text-gray-900 bg-gradient-to-r from-red-200 via-red-300 to-yellow-200 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-red-100 dark:focus:ring-red-400 rounded text-center text-4xl cursor-pointer w-66 h-12 z-30 flex justify-center items-center"
        >
          <FaMinus />
        </button>
        <input
          type="number"
          id="number-input"
          onChange={(e) => cin(Number(e.target.value))}
          aria-describedby="helper-text-explanation"
          className="bg-gray-50 border border-gray-300 text-gray-900  rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-80 text-center text-4xl p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
          value={c}
          max={9999999999}
          min={0}
        />

        <button
          onClick={() => cin((a) => a + 1)}
          type="button"
          className="text-gray-900 bg-gradient-to-r from-red-200 via-red-300 to-yellow-200 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-red-100 dark:focus:ring-red-400 rounded text-center text-4xl cursor-pointer w-66 h-12 z-30 flex justify-center items-center"
        >
          <HiPlus />
        </button>
      </div>
      <div className="grid grid-cols-5">
        {[...Array(10)].map((_, id) => {
          return <Digit num={val[id]} key={id} />;
        })}
      </div>
    </div>
  );
};

export default Fun;
