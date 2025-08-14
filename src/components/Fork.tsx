import Circle from "./Circle";
import { motion } from "motion/react";

interface PropsType {
  r1: number | null;
  r2: number | null;
  r3: number | null;
}

const Fork = ({ r1 = 0, r2 = 0, r3 = 0 }: PropsType) => {
  const styleFor = (
    r: number | null,
    color: string,
    direction: string,
    width: string,
    height: string
  ) => ({
    transform: `rotate(${r ?? 0}deg)`,
    background: `linear-gradient(to ${direction}, ${
      r !== null ? color : "rgba(0, 0, 0, 0.012)"
    } 47%, rgba(0, 0, 0, 0.12) 15%)`,
    // transition: "transform 0.5s ease, background 0.5s ease",
    width,
    height,
    position: "absolute" as const,
    // borderRadius: "9999px",
  });

  return (
    <Circle>
      <motion.div
        style={styleFor(r1, "rgba(0, 0, 0, 1)", "left", "95%", "0.5rem")}
      />
      <motion.div
        style={styleFor(r2, "rgba(0, 0, 0, 1)", "top", "0.5rem", "95%")}
      />
      <motion.div
        style={styleFor(r3, "rgba(0, 0, 0, 1)", "top", "0.5rem", "95%")}
      />
    </Circle>
  );
};

export default Fork;
