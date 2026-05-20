import { useState } from "react";

import players from "../data/players";

const SquadPage = () => {

  const [selectedPlayer, setSelectedPlayer] =
    useState(null);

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
          RCB SQUAD
        </p>

        <h1
          className="text-5xl md:text-7xl
          font-extrabold text-white
          mt-6"
        >

          OUR
          <span className="text-red-600">
            {" "}PLAYERS
          </span>

        </h1>

      </div>

      {/* Players */}

      <div
        className="max-w-7xl mx-auto
        grid grid-cols-1
        sm:grid-cols-2
        md:grid-cols-3
        lg:grid-cols-4
        gap-10"
      >

        {players.map((player, index) => (

          <div
            key={index}

            onClick={() =>
              setSelectedPlayer(player)
            }

            className="bg-zinc-900
            border border-red-900
            rounded-[30px]
            overflow-hidden
            hover:scale-105
            hover:border-red-500
            transition duration-500
            cursor-pointer"
          >

            {/* Image */}

            <div
              className="h-[320px]
              bg-gradient-to-b
              from-red-900/20
              to-black
              flex items-center
              justify-center"
            >

              <img
                src={player.image}

                alt={player.name}

                className="h-[300px]
                object-contain"
              />

            </div>

            {/* Content */}

            <div className="p-6">

              <h2
                className="text-3xl
                font-bold text-white"
              >
                {player.name}
              </h2>

              <p
                className="text-red-500
                mt-3 text-lg"
              >
                {player.role}
              </p>

            </div>

          </div>

        ))}

      </div>

      {/* MODAL */}

      {selectedPlayer && (

        <div
          className="fixed inset-0
          bg-black/80
          flex items-center
          justify-center
          z-50 px-6"
        >

          <div
            className="bg-zinc-900
            border border-red-900
            rounded-[40px]
            max-w-2xl w-full
            p-10 relative"
          >

            {/* Close */}

            <button
              onClick={() =>
                setSelectedPlayer(null)
              }

              className="absolute
              top-6 right-6
              text-white text-3xl"
            >
              ×
            </button>

            {/* Player */}

            <div className="text-center">

              <img
                src={selectedPlayer.image}

                alt={selectedPlayer.name}

                className="h-[250px]
                mx-auto object-contain"
              />

              <h1
                className="text-5xl
                font-extrabold text-white
                mt-6"
              >
                {selectedPlayer.name}
              </h1>

              <p
                className="text-red-500
                text-xl mt-3"
              >
                {selectedPlayer.role}
              </p>

            </div>

            {/* Stats */}

            <div
              className="grid grid-cols-2
              gap-6 mt-10"
            >

              <div className="bg-black p-5 rounded-2xl">
                <p className="text-zinc-400">
                  Matches
                </p>

                <h2 className="text-white text-3xl font-bold">
                  {selectedPlayer.matches}
                </h2>
              </div>

              <div className="bg-black p-5 rounded-2xl">
                <p className="text-zinc-400">
                  Runs
                </p>

                <h2 className="text-white text-3xl font-bold">
                  {selectedPlayer.runs}
                </h2>
              </div>

              <div className="bg-black p-5 rounded-2xl">
                <p className="text-zinc-400">
                  Strike Rate
                </p>

                <h2 className="text-white text-3xl font-bold">
                  {selectedPlayer.strikeRate}
                </h2>
              </div>

              <div className="bg-black p-5 rounded-2xl">
                <p className="text-zinc-400">
                  Jersey
                </p>

                <h2 className="text-white text-3xl font-bold">
                  #{selectedPlayer.jersey}
                </h2>
              </div>

            </div>

          </div>

        </div>

      )}

    </div>

  );
};

export default SquadPage;