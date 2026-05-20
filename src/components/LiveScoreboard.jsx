const LiveScoreboard = () => {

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
          LIVE MATCH CENTER
        </p>

        <h1
          className="text-5xl md:text-7xl
          font-extrabold text-white
          mt-6"
        >

          LIVE
          <span className="text-red-600">
            {" "}SCOREBOARD
          </span>

        </h1>

      </div>

      {/* Main Scoreboard */}

      <div
        className="max-w-6xl mx-auto
        bg-zinc-900
        border border-red-900
        rounded-[40px]
        overflow-hidden"
      >

        {/* Top Bar */}

        <div
          className="bg-red-700
          px-10 py-6
          flex justify-between
          items-center"
        >

          <div>

            <h2
              className="text-4xl
              font-extrabold text-white"
            >
              RCB
            </h2>

            <p className="text-red-100">
              Royal Challengers Bengaluru
            </p>

          </div>

          <div
            className="bg-black
            px-6 py-3 rounded-full"
          >

            <p
              className="text-green-400
              font-bold"
            >
              ● LIVE
            </p>

          </div>

        </div>

        {/* Content */}

        <div className="p-10">

          {/* Score */}

          <div
            className="grid grid-cols-1
            md:grid-cols-3
            gap-10 items-center"
          >

            {/* Team 1 */}

            <div className="text-center">

              <h1
                className="text-6xl
                font-extrabold text-white"
              >
                198/4
              </h1>

              <p className="text-zinc-400 mt-3">
                18.2 Overs
              </p>

            </div>

            {/* VS */}

            <div className="text-center">

              <h1
                className="text-5xl
                font-extrabold
                text-red-500"
              >
                VS
              </h1>

            </div>

            {/* Team 2 */}

            <div className="text-center">

              <h1
                className="text-6xl
                font-extrabold text-white"
              >
                172/8
              </h1>

              <p className="text-zinc-400 mt-3">
                20 Overs
              </p>

            </div>

          </div>

          {/* Match Summary */}

          <div
            className="mt-16
            bg-black
            border border-red-900
            rounded-[30px]
            p-8"
          >

            <h2
              className="text-3xl
              font-bold text-white"
            >
              Match Summary
            </h2>

            <p
              className="text-zinc-400
              mt-6 leading-8"
            >

              Virat Kohli smashes a stunning
              half-century as RCB dominates the
              chase against Chennai Super Kings
              at Chinnaswamy Stadium.

            </p>

          </div>

          {/* Players */}

          <div
            className="grid grid-cols-1
            md:grid-cols-2
            gap-10 mt-16"
          >

            {/* Batter */}

            <div
              className="bg-black
              border border-red-900
              rounded-[30px]
              p-8"
            >

              <h3
                className="text-red-500
                text-2xl font-bold"
              >
                Top Batter
              </h3>

              <h1
                className="text-4xl
                font-extrabold text-white
                mt-6"
              >
                Virat Kohli
              </h1>

              <p
                className="text-zinc-400
                mt-4"
              >
                84 Runs • 49 Balls
              </p>

            </div>

            {/* Bowler */}

            <div
              className="bg-black
              border border-red-900
              rounded-[30px]
              p-8"
            >

              <h3
                className="text-red-500
                text-2xl font-bold"
              >
                Top Bowler
              </h3>

              <h1
                className="text-4xl
                font-extrabold text-white
                mt-6"
              >
                Hazlewood
              </h1>

              <p
                className="text-zinc-400
                mt-4"
              >
                4 Wickets • 22 Runs
              </p>

            </div>

          </div>

        </div>

      </div>

    </section>

  );
};

export default LiveScoreboard;