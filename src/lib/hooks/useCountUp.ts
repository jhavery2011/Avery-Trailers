import { useEffect, useState } from "react";

export function useCountUp(to: number, duration = 2) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const end = to;
    const increment = end / (duration * 60); // Assuming 60 fps
    let current = 0;

    const step = () => {
      current += increment;
      if (current >= end) {
        setCount(end);
        return;
      }
      setCount(Math.floor(current));
      requestAnimationFrame(step);
    };

    step();
  }, [to, duration]);

  return count;
}
