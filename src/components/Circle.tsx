import React from "react";

interface propsType {
  children: React.ReactNode;
}
const Circle = ({ children }: propsType) => {
  return (
    <div className="size-20 _border  rounded-full  flex justify-center items-center overflow-hidden relative">
      {children}
    </div>
  );
};

export default Circle;
