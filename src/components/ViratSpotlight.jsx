import virat from "../assets/virat.png";

const ViratSpotlight = () => {

  return (

    <section
      className="bg-black
      py-32 px-6"
    >

      <div
        className="max-w-7xl mx-auto
        grid grid-cols-1
        md:grid-cols-2
        gap-20 items-center"
      >

        {/* Left */}

        <div>

          <p
            className="text-red-500
            tracking-[6px]
            font-bold"
          >
            KING OF RCB
          </p>

          <h1
            className="text-6xl md:text-8xl
            font-extrabold
            text-white mt-6"
          >

            VIRAT
            <span className="text-red-600">
              {" "}KOHLI
            </span>

          </h1>

          <p
            className="text-zinc-400
            text-xl leading-9
            mt-10"
          >

            One of the greatest batsmen in IPL history
            and the heartbeat of Royal Challengers
            Bengaluru.

          </p>

          {/* Stats */}

          <div
            className="grid grid-cols-2
            gap-6 mt-14"
          >

            <div
              className="bg-zinc-900
              border border-red-900
              rounded-[30px]
              p-8"
            >

              <h1
                className="text-5xl
                font-bold text-white"
              >
                8000+
              </h1>

              <p className="text-zinc-400 mt-3">
                IPL Runs
              </p>

            </div>

            <div
              className="bg-zinc-900
              border border-red-900
              rounded-[30px]
              p-8"
            >

              <h1
                className="text-5xl
                font-bold text-white"
              >
                8
              </h1>

              <p className="text-zinc-400 mt-3">
                IPL Tons
              </p>

            </div>

          </div>

        </div>

        {/* Right */}

        <div className="flex justify-center">

          <img
            src={virat}

            alt="Virat Kohli"

            className="w-[350px]
            md:w-[500px]
            drop-shadow-[0_0_80px_rgba(255,0,0,0.5)]"
          />

        </div>

      </div>

    </section>

  );
};

export default ViratSpotlight;