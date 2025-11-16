"use client";

import { motion, useAnimation, useInView } from "motion/react";
import { useEffect, useRef } from "react";
import { JSX } from "react/jsx-runtime";

interface BoxRevealProps {
  children: JSX.Element;
  width?: "fit-content" | "100%" | "full";
  boxColor?: string;
  duration?: number;
  className?: string;
}

export const BoxReveal = ({
  children,
  width = "fit-content",
  boxColor = "#5046e6",
  duration,
  className,
}: BoxRevealProps) => {
  const mainControls = useAnimation();
  const slideControls = useAnimation();

  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      slideControls.start("visible");
      mainControls.start("visible");
    } else {
      slideControls.start("hidden");
      mainControls.start("hidden");
    }
  }, [isInView, mainControls, slideControls]);

  return (
    <div 
      ref={ref} 
      className={className}
      style={{ 
        position: "relative", 
        width: width === "full" ? "100vw" : width,
        overflow: "hidden",
        maxWidth: "100%"
      }}
    >
      <motion.div
        variants={{
          hidden: { opacity: 0, y: 75 },
          visible: { opacity: 1, y: 0 },
        }}
        initial="hidden"
        animate={mainControls}
        transition={{ duration: duration ? duration : 0.5, delay: 0.25 }}
        style={{ width: "100%" }}
      >
        {children}
      </motion.div>

      <motion.div
        variants={{
          hidden: { left: 0 },
          visible: { left: "100%" },
        }}
        initial="hidden"
        animate={slideControls}
        transition={{ duration: duration ? duration : 0.5, ease: "easeIn" }}
        style={{
          position: "absolute",
          top: 4,
          bottom: 4,
          left: 0,
          right: 0,
          zIndex: 20,
          background: boxColor,
          width: "100%"
        }}
      />
    </div>
  );
};
