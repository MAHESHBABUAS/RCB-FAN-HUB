import { useEffect, useState } from "react";

const MatchCenter = () => {

  const [matches, setMatches] = useState([]);

  const [search, setSearch] = useState("");

  useEffect(() => {

    const fetchMatches = async () => {

      try {

        const response = await fetch(
          "https://jsonplaceholder.typicode.com/posts"
        );

        const data = await response.json();

        setMatches(data.slice(0, 10));

      } catch (error) {

        console.log(error);

      }

    };

    fetchMatches();

  }, []);

  const filteredMatches = matches.filter((match) =>
    match.title
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (

    <section
      id="matches"

      className="bg-black py-24 px-6"
    >

      {/* Heading */}

      <div className="text-center mb-20">

        <h1
          className="text-5xl md:text-7xl
          font-extrabold text-white"
        >

          MATCH
          <span className="text-red-600">
            {" "}CENTER
          </span>

        </h1>

        <p className="text-zinc-400 mt-6 text-lg">
          Latest RCB match insights and updates
        </p>

      </div>

      {/* Search */}

      <div className="max-w-2xl mx-auto mb-16">

        <input
          type="text"

          placeholder="Search Matches..."

          value={search}

          onChange={(e) =>
            setSearch(e.target.value)
          }

          className="w-full bg-zinc-900
          border border-red-900
          focus:border-red-500
          outline-none
          text-white px-6 py-4
          rounded-full"
        />

      </div>

      {/* Cards */}

      <div
        className="grid grid-cols-1
        md:grid-cols-2 lg:grid-cols-3
        gap-10"
      >

        {filteredMatches.map((match) => (

          <div
            key={match.id}

            className="bg-zinc-900
            border border-red-900
            rounded-[30px]
            p-8 hover:border-red-500
            transition duration-300"
          >

            <h3 className="text-red-500 font-bold">
              MATCH #{match.id}
            </h3>

            <h2
              className="text-2xl
              font-bold text-white mt-5"
            >
              {match.title}
            </h2>

            <p className="text-zinc-400 mt-5">
              {match.body}
            </p>

            <button
              className="mt-8 bg-red-700
              hover:bg-red-600
              px-6 py-3 rounded-full
              text-white transition"
            >
              View Details
            </button>

          </div>

        ))}

      </div>

    </section>
  );
};

export default MatchCenter;