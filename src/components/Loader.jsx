const Loader = () => {

  return (

    <div
      className="fixed inset-0
      bg-black
      flex flex-col
      items-center
      justify-center
      z-[9999]"
    >

      {/* Logo */}

      <h1
        className="text-7xl md:text-9xl
        font-extrabold
        text-red-600
        animate-pulse"
      >

        RCB

      </h1>

      <p
        className="text-zinc-400
        text-xl mt-6
        tracking-[8px]"
      >

        FAN HUB

      </p>

    </div>

  );
};

export default Loader;