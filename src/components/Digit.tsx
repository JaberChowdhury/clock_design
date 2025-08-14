import type React from "react";
import Clock from "./Clock";
import Fork from "./Fork";

interface PropsType {
  num: number;
}

const Digit = ({ num }: PropsType) => {
  let c = -1;
  // const fork_pos = [6, 7, 10, 11, 14, 15];
  if (num > 9 || num < 0) {
    num = 0;
  }
  const dig = [
    {
      id: 0,
      rotation: [
        [0, 0, 0],
        [180, 0, 0],
        [-90, 0, 0],
        [-90, 0, 0],
        [0, 180, 180],
        [-180, 180, 180],
      ],
    },
    {
      id: 1,
      rotation: [
        [null, null, null],
        [90, 0, 0],
        [null, null, null],
        [90, 180, 180],
        [null, null, null],
        [null, 180, 180],
      ],
    },
    {
      id: 2,
      rotation: [
        [0, -90, -90],
        [180, 0, 0],
        [0, 0, 0],
        [-180, -180, -180],
        [0, -180, -180],
        [-180, 90, 90],
      ],
    },
    {
      id: 3,
      rotation: [
        [0, -90, -90],
        [180, 0, 0],
        [0, -90, -90],
        [-180, -180, 0],
        [0, -90, -90],
        [-180, 180, 180],
      ],
    },
    {
      id: 4,
      rotation: [
        [90, 0, 0],
        [90, 0, 0],
        [0, -180, -180],
        [-180, -180, 0],
        [null, null, null],
        [-90, 180, 180],
      ],
    },
    {
      id: 5,
      rotation: [
        [0, 0, 0],
        [-180, 90, 90],
        [0, -180, -180],
        [-180, 0, 0],
        [0, -90, -90],
        [-180, 180, 180],
      ],
    },
    {
      id: 6,
      rotation: [
        [0, 0, 0],
        [-180, 90, 90],
        [0, 0, -180],
        [-180, 0, 0],
        [0, -180, -180],
        [-180, 180, 180],
      ],
    },
    {
      id: 7,
      rotation: [
        [0, -90, -90],
        [-180, 0, 0],
        [null, null, null],
        [90, 180, 180],
        [null, null, null],
        [null, 180, 180],
      ],
    },
    {
      id: 8,
      rotation: [
        [0, 0, 0],
        [-180, 0, 0],
        [0, 0, -180],
        [-180, 0, -180],
        [0, -180, -180],
        [-180, 180, 180],
      ],
    },
    {
      id: 9,
      rotation: [
        [0, 0, 0],
        [-180, 0, 0],
        [0, -180, -180],
        [-180, 0, -180],
        [0, -90, -90],
        [-180, 180, 180],
      ],
    },
  ];

  const selected = dig[num] ?? dig[0];

  const elements: React.ReactNode[] = [];

  for (let i = 0; i < 5; i++) {
    for (let j = 0; j < 4; j++) {
      const key = i * 5 + j;
      if (i === 0 || i === 4 || j === 0 || j === 3) {
        elements.push(<Clock key={key} />);
      } else {
        c++;
        elements.push(
          <Fork
            key={key}
            r1={selected.rotation[c][0]}
            r2={selected.rotation[c][1]}
            r3={selected.rotation[c][2]}
          />
        );
      }
    }
  }
  return (
    <div className="grid grid-cols-4">
      {/* {[...Array(20)].map((_, id) => {
        if (!fork_pos.includes(id + 1)) {
          return <Clock key={id} />;
        } else {
          c++;
          return (
            <Fork
              key={id}
              r1={selected.rotation[c][0]}
              r2={selected.rotation[c][1]}
              r3={selected.rotation[c][2]}
            />
          );
        }
      })} */}
      {elements}
    </div>
  );
};

export default Digit;
