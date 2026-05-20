const matches = [

  {
    team1: "RCB",
    team2: "CSK",
    venue: "Chinnaswamy Stadium",
    date: "25 May 2026",
    status: "Upcoming",
  },

  {
    team1: "RCB",
    team2: "MI",
    venue: "Wankhede Stadium",
    date: "30 May 2026",
    status: "Upcoming",
  },

  {
    team1: "RCB",
    team2: "KKR",
    venue: "Eden Gardens",
    date: "4 June 2026",
    status: "Upcoming",
  },

  {
    team1: "RCB",
    team2: "SRH",
    venue: "Hyderabad Stadium",
    date: "10 June 2026",
    status: "Upcoming",
  },

];

const MatchesPage = () => {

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
          MATCH CENTER
        </p>

        <h1
          className="text-5xl md:text-7xl
          font-extrabold text-white
          mt-6"
        >

          UPCOMING
          <span className="text-red-600">
            {" "}MATCHES
          </span>

        </h1>

      </div>

      {/* Match Cards */}

      <div
        className="max-w-6xl mx-auto
        grid grid-cols-1
        md:grid-cols-2
        gap-10"
      >

        {matches.map((match, index) => (

          <div
            key={index}

            className="bg-zinc-900
            border border-red-900
            rounded-[35px]
            p-10
            hover:border-red-500
            hover:scale-105
            transition duration-500"
          >

            {/* Status */}

            <div
              className="inline-block
              bg-red-700
              px-5 py-2
              rounded-full
              text-white text-sm
              font-semibold"
            >

              {match.status}

            </div>

            {/* Teams */}

            <h1
              className="text-5xl
              font-extrabold
              text-white mt-8"
            >

              {match.team1}

              <span className="text-red-600">
                {" "}VS{" "}
              </span>

              {match.team2}

            </h1>

            {/* Venue */}

            <p
              className="text-zinc-400
              text-xl mt-8"
            >

              📍 {match.venue}

            </p>

            {/* Date */}

            <p
              className="text-zinc-400
              text-xl mt-4"
            >

              📅 {match.date}

            </p>

            {/* Button */}

            <button
              className="mt-10
              bg-red-700
              hover:bg-red-600
              px-8 py-4
              rounded-full
              text-white
              font-semibold
              transition"
            >

              View Match

            </button>

          </div>

        ))}

      </div>

    </div>

  );
};

export default MatchesPage;