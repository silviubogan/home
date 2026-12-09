"use client";

import { motion, useScroll } from "motion/react";
import { useEffect, useRef, useState } from "react";

export const ProgressBar = () => {
  const { scrollYProgress } = useScroll();

  // true if maximum width of device is 767px
  const [matches, setMatches] = useState(true);

  const matchRef = useRef<MediaQueryList>(null);
  useEffect(() => {
    // use this MediaQueryList object from the global scope
    // because it evaluates only when read with the matches property,
    // so there is no need to use a ref
    matchRef.current = window.matchMedia("(min-width: 768px)");
    setMatches(!matchRef.current.matches!);
    matchRef.current.addEventListener("change", () => {
      setMatches(!matchRef.current!.matches!);
    });
    return () => {
      matchRef.current = null;
    };
  }, []);

  return (
    matches && (
      <motion.div
        style={{ scaleX: scrollYProgress }}
        className="progress-bar"
      />
    )
  );
};
