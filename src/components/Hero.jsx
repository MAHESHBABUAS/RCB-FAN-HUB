import logo from "../assets/rcb-logo-new.png";

const Hero = () => {

  return (

    <section
      className="relative
      min-h-screen pt-32
      bg-gradient-to-b
      from-[#160000]
      via-black
      to-black
      flex flex-col
      items-center
      justify-center
      text-center
      px-6
      overflow-hidden"
    >

      {/* Glow */}

      <div
        className="absolute
        w-[500px]
        h-[500px]
        bg-red-700/20
        blur-[140px]
        rounded-full"
      ></div>

      {/* Logo */}

      <img
        src={logo}

        alt="RCB Logo"

        className="w-52
        relative z-10
        drop-shadow-[0_0_30px_red]"
      />

      {/* Playbold */}

      <p
        className="text-red-500
        tracking-[10px]
        font-bold
        mt-4 relative z-10"
      >

        #PLAYBOLD

      </p>

      {/* Title */}

      <h1
        className="text-6xl
        md:text-8xl
        font-extrabold
        text-white
        mt-10 relative z-10
        leading-tight"
      >

        ROYAL
        <span className="text-red-600">
          {" "}CHALLENGERS
        </span>

        <br />

        BENGALURU

      </h1>

      {/* Subtitle */}

      <p
        className="text-zinc-400
        text-xl
        mt-8
        max-w-3xl
        relative z-10
        leading-9"
      >

        The ultimate fan platform for
        Royal Challengers Bengaluru —
        players, matches, stats,
        tickets, fan community
        and everything RCB 🔥

      </p>

      {/* Buttons */}

      <div
        className="flex flex-wrap
        justify-center
        gap-6 mt-12
        relative z-10"
      >

        <button
          className="bg-red-700
          hover:bg-red-600
          px-10 py-5
          rounded-full
          text-white
          text-lg
          font-bold
          transition"
        >

          Explore Squad

        </button>

        <button
          className="border
          border-white
          hover:border-red-500
          hover:text-red-500
          px-10 py-5
          rounded-full
          text-white
          text-lg
          font-bold
          transition"
        >

          Watch Highlights

        </button>

      </div>

    </section>

  );
};

export default Hero;