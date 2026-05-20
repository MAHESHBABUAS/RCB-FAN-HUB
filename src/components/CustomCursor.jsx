import { useEffect } from "react";

const CustomCursor = () => {

  useEffect(() => {

    const cursor =
      document.querySelector(".custom-cursor");

    const moveCursor = (e) => {

      cursor.style.left = `${e.clientX}px`;

      cursor.style.top = `${e.clientY}px`;

    };

    window.addEventListener(
      "mousemove",
      moveCursor
    );

    return () => {

      window.removeEventListener(
        "mousemove",
        moveCursor
      );

    };

  }, []);

  return (

    <div
      className="custom-cursor
      fixed w-8 h-8
      rounded-full
      bg-red-600/40
      border border-red-500
      pointer-events-none
      -translate-x-1/2
      -translate-y-1/2
      z-[9999]
      backdrop-blur-sm"
    ></div>

  );
};

export default CustomCursor;