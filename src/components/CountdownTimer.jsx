import { useEffect, useState } from "react";

const CountdownTimer = () => {

  const targetDate =
    new Date("2026-06-01T19:30:00");

  const calculateTimeLeft = () => {

    const difference =
      targetDate - new Date();

    let timeLeft = {};

    if (difference > 0) {

      timeLeft = {

        days: Math.floor(
          difference /
          (1000 * 60 * 60 * 24)
        ),

        hours: Math.floor(
          (difference /
            (1000 * 60 * 60)) % 24
        ),

        minutes: Math.floor(
          (difference / 1000 / 60) % 60
        ),

        seconds: Math.floor(
          (difference / 1000) % 60
        ),

      };

    }

    return timeLeft;

  };

  const [timeLeft, setTimeLeft] =
    useState(calculateTimeLeft());

  useEffect(() => {

    const timer = setInterval(() => {

      setTimeLeft(calculateTimeLeft());

    }, 1000);

    return () => clearInterval(timer);

  }, []);

  return (

    <section
      className="bg-black
      py-32 px-6"
    >

      {/* Heading */}

      <div className="text-center mb-20">

        <p
          className="text-red-500
          tracking-[6px]
          font-bold"
        >
          NEXT BIG MATCH
        </p>

        <h1
          className="text-5xl md:text-7xl
          font-extrabold text-white
          mt-6"
        >

          RCB
          <span className="text-red-600">
            {" "}VS{" "}
          </span>

          CSK

        </h1>

      </div>

      {/* Timer */}

      <div
        className="max-w-5xl mx-auto
        grid grid-cols-2
        md:grid-cols-4
        gap-10"
      >

        {/* Days */}

        <div
          className="bg-zinc-900
          border border-red-900
          rounded-[40px]
          p-12 text-center"
        >

          <h1
            className="text-6xl
            font-extrabold text-white"
          >
            {timeLeft.days || 0}
          </h1>

          <p
            className="text-zinc-400
            text-xl mt-4"
          >
            Days
          </p>

        </div>

        {/* Hours */}

        <div
          className="bg-zinc-900
          border border-red-900
          rounded-[40px]
          p-12 text-center"
        >

          <h1
            className="text-6xl
            font-extrabold text-white"
          >
            {timeLeft.hours || 0}
          </h1>

          <p
            className="text-zinc-400
            text-xl mt-4"
          >
            Hours
          </p>

        </div>

        {/* Minutes */}

        <div
          className="bg-zinc-900
          border border-red-900
          rounded-[40px]
          p-12 text-center"
        >

          <h1
            className="text-6xl
            font-extrabold text-white"
          >
            {timeLeft.minutes || 0}
          </h1>

          <p
            className="text-zinc-400
            text-xl mt-4"
          >
            Minutes
          </p>

        </div>

        {/* Seconds */}

        <div
          className="bg-zinc-900
          border border-red-900
          rounded-[40px]
          p-12 text-center"
        >

          <h1
            className="text-6xl
            font-extrabold text-white"
          >
            {timeLeft.seconds || 0}
          </h1>

          <p
            className="text-zinc-400
            text-xl mt-4"
          >
            Seconds
          </p>

        </div>

      </div>

    </section>

  );
};

export default CountdownTimer;