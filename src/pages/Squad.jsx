import { useState } from "react";

import playersData from "../data/players";

import PlayerCard from "../components/PlayerCard";

const Squad = () => {

  const [players, setPlayers] =
    useState(playersData);

  const [draggedIndex, setDraggedIndex] =
    useState(null);

  // Drag Start

  const handleDragStart = (index) => {

    setDraggedIndex(index);

  };

  // Drop

  const handleDrop = (index) => {

    const updatedPlayers = [...players];

    const draggedPlayer =
      updatedPlayers[draggedIndex];

    updatedPlayers.splice(draggedIndex, 1);

    updatedPlayers.splice(index, 0, draggedPlayer);

    setPlayers(updatedPlayers);

  };

  return (

    <section
      id="squad"

      className="bg-black py-24 px-6"
    >

      {/* Heading */}

      <div className="text-center mb-20">

        <h1
          className="text-5xl md:text-7xl
          font-extrabold text-white"
        >

          RCB

          <span className="text-red-600">
            {" "}PLAYING XI
          </span>

        </h1>

        <p className="text-zinc-400 mt-6 text-lg">

          Drag and rearrange your favorite squad lineup

        </p>

      </div>

      {/* Grid */}

      <div
        className="grid grid-cols-1
        sm:grid-cols-2 lg:grid-cols-4
        gap-10"
      >

        {players.map((player, index) => (

          <div
            key={index}

            draggable

            onDragStart={() =>
              handleDragStart(index)
            }

            onDragOver={(e) =>
              e.preventDefault()
            }

            onDrop={() =>
              handleDrop(index)
            }

            className="cursor-grab"
          >

            <PlayerCard player={player} />

          </div>

        ))}

      </div>

    </section>
  );
};

export default Squad;