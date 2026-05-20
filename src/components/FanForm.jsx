import { useState } from "react";

const FanForm = () => {

  const [fanData, setFanData] =
    useState(null);

  const handleSubmit = (e) => {

    e.preventDefault();

    const fullName =
      document.querySelector("#fullname").value;

    const email =
      document.querySelector("#email").value;

    const favoritePlayer =
      document.querySelector("#player").value;

    setFanData({
      fullName,
      email,
      favoritePlayer,
    });

  };

  return (

    <section
      id="fanform"

      className="bg-black py-24 px-6"
    >

      {/* Heading */}

      <div className="text-center mb-20">

        <h1
          className="text-5xl md:text-7xl
          font-extrabold text-white"
        >

          FAN
          <span className="text-red-600">
            {" "}REGISTRATION
          </span>

        </h1>

      </div>

      {/* Form */}

      <form
        onSubmit={handleSubmit}

        className="max-w-4xl mx-auto
        bg-zinc-900 border border-red-900
        rounded-[30px] p-10"
      >

        {/* Name */}

        <div className="mb-8">

          <label className="text-white block mb-3">
            Full Name
          </label>

          <input
            id="fullname"
            type="text"

            placeholder="Enter your name"

            className="w-full bg-black
            border border-zinc-700
            focus:border-red-500
            outline-none text-white
            px-6 py-4 rounded-xl"
          />

        </div>

        {/* Email */}

        <div className="mb-8">

          <label className="text-white block mb-3">
            Email
          </label>

          <input
            id="email"
            type="email"

            placeholder="Enter your email"

            className="w-full bg-black
            border border-zinc-700
            focus:border-red-500
            outline-none text-white
            px-6 py-4 rounded-xl"
          />

        </div>

        {/* Player */}

        <div className="mb-10">

          <label className="text-white block mb-3">
            Favorite Player
          </label>

          <select
            id="player"

            className="w-full bg-black
            border border-zinc-700
            focus:border-red-500
            outline-none text-white
            px-6 py-4 rounded-xl"
          >

            <option>Virat Kohli</option>
            <option>Josh Hazlewood</option>
            <option>Tim David</option>

          </select>

        </div>

        {/* Button */}

        <button
          type="submit"

          className="bg-red-700
          hover:bg-red-600
          px-10 py-4 rounded-full
          text-white font-semibold
          transition duration-300"
        >
          Join Fan Club
        </button>

      </form>

      {/* Output */}

      {fanData && (

        <div
          className="max-w-4xl mx-auto
          mt-16 bg-zinc-900
          border border-red-900
          rounded-[30px] p-10
          text-white"
        >

          <h2
            className="text-4xl font-bold
            text-red-500 mb-8"
          >
            Registration Details
          </h2>

          <p className="mb-4">
            <strong>Name:</strong>
            {" "} {fanData.fullName}
          </p>

          <p className="mb-4">
            <strong>Email:</strong>
            {" "} {fanData.email}
          </p>

          <p className="mb-4">
            <strong>Favorite Player:</strong>
            {" "} {fanData.favoritePlayer}
          </p>

        </div>

      )}

    </section>
  );
};

export default FanForm;