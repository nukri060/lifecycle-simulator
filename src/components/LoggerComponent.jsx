import { useEffect, useState } from "react";

export function LoggerComponent() {
  const [counter, setCounter] = useState(0);

  useEffect(() => {
    console.log("Mounted!");

    const intervalId = setInterval(() => {
      setCounter((prev) => prev + 1);
    }, 1000);

    return () => {
      clearInterval(intervalId);
      console.log("Unmounted!");
    };
  }, []);

  useEffect(() => {
    if (counter > 0) {
      console.log("Updated!");
    }
  }, [counter]);

  return (
    <div>
      <h2>Counter: {counter}</h2>
    </div>
  );
}
