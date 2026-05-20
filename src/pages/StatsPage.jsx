const stats = [

  {
    title: "Total IPL Runs",
    value: "9,145+",
  },

  {
    title: "Team Strike Rate",
    value: "145.8",
  },

  {
    title: "Win Percentage",
    value: "52%",
  },

  {
    title: "Total Sixes",
    value: "980+",
  },

];

const topPlayers = [

  {
    name: "Virat Kohli",
    runs: "9,145+",
  },

  {
    name: "Tim David",
    runs: "800+",
  },

  {
    name: "Devdutt Padikkal",
    runs: "1,700+",
  },

  {
    name: "Venkatesh Iyer",
    runs: "1,500+",
  },

];

const StatsPage = () => {

  return (

    <div
      className="min-h-screen
      bg-black
      pt-36 px-6 pb-20"
    >

      {/* Heading */}

      <div className="text-center mb-20">

        <p
          className="text-red-500
          tracking-[6px]
          font-bold"
        >
          TEAM ANALYTICS
        </p>

        <h1
          className="text-5xl md:text-7xl
          font-extrabold text-white
          mt-6"
        >

          RCB
          <span className="text-red-600">
            {" "}STATISTICS
          </span>

        </h1>

      </div>

      {/* Stat Cards */}

      <div
        className="max-w-7xl mx-auto
        grid grid-cols-1
        sm:grid-cols-2
        lg:grid-cols-4
        gap-10"
      >

        {stats.map((item, index) => (

          <div
            key={index}

            className="bg-zinc-900
            border border-red-900
            rounded-[35px]
            p-10 text-center
            hover:border-red-500
            hover:scale-105
            transition duration-500"
          >

            <h1
              className="text-5xl
              font-extrabold text-white"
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

      {/* Top Players */}

      <div
        className="max-w-5xl mx-auto
        mt-24"
      >

        <h2
          className="text-4xl
          font-extrabold text-white
          mb-10 text-center"
        >

          TOP RUN SCORERS

        </h2>

        <div className="space-y-6">

          {topPlayers.map((player, index) => (

            <div
              key={index}

              className="bg-zinc-900
              border border-red-900
              rounded-[30px]
              p-8 flex
              justify-between
              items-center"
            >

              <h3
                className="text-2xl
                font-bold text-white"
              >
                {player.name}
              </h3>

              <p
                className="text-red-500
                text-2xl font-bold"
              >
                {player.runs}
              </p>

            </div>

          ))}

        </div>

      </div>

    </div>

  );
};

export default StatsPage;