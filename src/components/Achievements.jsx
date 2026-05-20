const achievements = [

  {
    title: "IPL Runs",
    value: "8500+",
  },

  {
    title: "Matches",
    value: "260+",
  },

  {
    title: "Fans",
    value: "18M+",
  },

  {
    title: "Sixes",
    value: "320+",
  },

];

const Achievements = () => {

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
          RCB ACHIEVEMENTS
        </p>

        <h1
          className="text-5xl md:text-7xl
          font-extrabold text-white
          mt-6"
        >

          RECORDS &
          <span className="text-red-600">
            {" "}LEGACY
          </span>

        </h1>

      </div>

      {/* Cards */}

      <div
        className="grid grid-cols-1
        md:grid-cols-2 lg:grid-cols-4
        gap-10 max-w-7xl mx-auto"
      >

        {achievements.map((item, index) => (

          <div
            key={index}

            className="bg-zinc-900
            border border-red-900
            rounded-[40px]
            p-12 text-center
            hover:border-red-500
            transition duration-500
            hover:scale-105"
          >

            <h1
              className="text-6xl
              font-extrabold
              text-white"
            >
              {item.value}
            </h1>

            <p
              className="text-zinc-400
              text-xl mt-6"
            >
              {item.title}
            </p>

          </div>

        ))}

      </div>

    </section>

  );
};

export default Achievements;