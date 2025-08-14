import { useEffect, useState } from "react";
import Clock from "./Clock";
import Digit from "./Digit";

const Home = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    if (window) {
    }
    return () => clearInterval(interval);
  }, []);

  const seconds = time.getSeconds();
  const minutes = time.getMinutes();
  const hours = time.getHours() % 12;

  return (
    <div className=" w-full min-h-screen flex justify-center items-center gap-x-2">
      <div className="absolute scale-1300 opacity-15">
        <Clock />
      </div>
      <div className="flex flex-col gap-2">
        <div className="flex border-4 border-slate-900">
          <Digit num={Math.floor(hours / 10)} />
          <Digit num={hours % 10} />
        </div>
        <div className="flex border-4 border-slate-900">
          <Digit num={Math.floor(minutes / 10)} />
          <Digit num={minutes % 10} />
        </div>
      </div>
      <div className="border-4 border-slate-900 flex flex-col gap-y-4">
        <Digit num={Math.floor(seconds / 10)} />
        <Digit num={seconds % 10} />
      </div>
    </div>
  );
};

export default Home;
