import { useState } from "react";

const PlayerCard = ({ player }) => {

  const [open, setOpen] = useState(false);

  return (
    <>

      {/* Card */}

      <div
        className="group relative rounded-[30px]
        overflow-hidden bg-zinc-900
        border border-red-900
        hover:border-red-500
        transition duration-500
        hover:-translate-y-4
        hover:shadow-[0_0_40px_rgba(255,0,0,0.4)]"
      >

        {/* Glow */}

        <div
          className="absolute inset-0
          bg-gradient-to-t
          from-red-900/40
          via-transparent
          to-transparent
          opacity-0 group-hover:opacity-100
          transition duration-500"
        ></div>

        {/* Image */}

        <div className="h-[420px] overflow-hidden">

          <img
            src={player.image}
            alt={player.name}
            className="w-full h-full object-cover
            group-hover:scale-110
            transition duration-700"
          />

        </div>

        {/* Content */}

        <div className="p-6 relative z-10">

          <h2 className="text-3xl font-bold text-white">
            {player.name}
          </h2>

          <p className="text-red-500 mt-3">
            {player.role}
          </p>

          {/* Stats */}

          <div className="flex justify-between mt-6 text-zinc-400">

            <div>
              <p className="text-sm">Matches</p>
              <h3 className="text-white font-bold text-xl">
                14
              </h3>
            </div>

            <div>
              <p className="text-sm">Runs</p>
              <h3 className="text-white font-bold text-xl">
                450
              </h3>
            </div>

            <div>
              <p className="text-sm">SR</p>
              <h3 className="text-white font-bold text-xl">
                152
              </h3>
            </div>

          </div>

          {/* Button */}

          <button
            onClick={() => setOpen(true)}

            className="mt-8 w-full
            bg-red-700 hover:bg-red-600
            py-3 rounded-full
            text-white font-semibold
            transition duration-300"
          >
            View Profile
          </button>

        </div>

      </div>

      {/* MODAL */}

      {open && (

        <div
          className="fixed inset-0 z-50
          bg-black/80 backdrop-blur-md
          flex justify-center items-center
          px-6"
        >

          <div
            className="relative bg-zinc-900
            border border-red-700
            rounded-[40px]
            max-w-4xl w-full
            p-10"
          >

            {/* Close Button */}

            <button
              onClick={() => setOpen(false)}

              className="absolute top-6 right-6
              text-white text-3xl"
            >
              ✕
            </button>

            {/* Modal Content */}

            <div
              className="grid md:grid-cols-2
              gap-10 items-center"
            >

              {/* Image */}

              <img
                src={player.image}
                alt={player.name}
                className="w-full rounded-[30px]"
              />

              {/* Details */}

              <div>

                <h1
                  className="text-5xl
                  font-extrabold text-white"
                >
                  {player.name}
                </h1>

                <p
                  className="text-red-500
                  text-2xl mt-4"
                >
                  {player.role}
                </p>

                <p
                  className="text-zinc-400
                  mt-8 leading-8"
                >
                  One of the key players of
                  Royal Challengers Bengaluru
                  delivering explosive performances
                  and match-winning moments.
                </p>

                {/* Stats */}

                <div
                  className="grid grid-cols-2
                  gap-6 mt-10"
                >

                  <div
                    className="bg-black
                    rounded-2xl p-6"
                  >
                    <p className="text-zinc-400">
                      Matches
                    </p>

                    <h2
                      className="text-4xl
                      font-bold text-white mt-3"
                    >
                      14
                    </h2>
                  </div>

                  <div
                    className="bg-black
                    rounded-2xl p-6"
                  >
                    <p className="text-zinc-400">
                      Strike Rate
                    </p>

                    <h2
                      className="text-4xl
                      font-bold text-white mt-3"
                    >
                      152
                    </h2>
                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      )}

    </>
  );
};

export default PlayerCard;