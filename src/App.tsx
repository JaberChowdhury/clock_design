import { useEffect, useState } from "react";
import Warning from "./components/Warning";
import Toggle from "./components/Toggle";

const App = () => {
  const [size, setSize] = useState<null | number>(null);

  useEffect(() => {
    if (window) {
      window.onresize = () => {
        setSize(window.innerWidth);
      };
      setSize(window.innerWidth);
    }
  }, []);
  if (size && size >= 1000) {
    return (
      <>
        <Toggle />
      </>
    );
  } else {
    return <Warning />;
  }
};

export default App;
