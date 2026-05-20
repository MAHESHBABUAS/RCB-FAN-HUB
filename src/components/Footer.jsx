const Footer = () => {

  return (

    <footer
      className="bg-black
      border-t border-red-900
      py-16 px-6"
    >

      <div
        className="max-w-7xl mx-auto
        grid grid-cols-1
        md:grid-cols-3
        gap-12"
      >

        {/* Brand */}

        <div>

          <h1
            className="text-4xl
            font-extrabold text-white"
          >

            RCB

            <span className="text-red-600">
              {" "}FAN HUB
            </span>

          </h1>

          <p
            className="text-zinc-400
            mt-6 leading-8"
          >

            A premium fan experience website
            dedicated to Royal Challengers
            Bengaluru and millions of passionate
            RCB supporters around the world.

          </p>

        </div>

        {/* Quick Links */}

        <div>

          <h2
            className="text-2xl
            font-bold text-white"
          >
            Quick Links
          </h2>

          <ul
            className="mt-6
            space-y-4 text-zinc-400"
          >

            <li className="hover:text-red-500 cursor-pointer">
              Home
            </li>

            <li className="hover:text-red-500 cursor-pointer">
              Squad
            </li>

            <li className="hover:text-red-500 cursor-pointer">
              Matches
            </li>

            <li className="hover:text-red-500 cursor-pointer">
              Tickets
            </li>

          </ul>

        </div>

        {/* Social */}

        <div>

          <h2
            className="text-2xl
            font-bold text-white"
          >
            Follow RCB
          </h2>

          <div
            className="flex gap-4 mt-6"
          >

            <div
              className="w-14 h-14
              rounded-full
              bg-zinc-900
              border border-red-900
              flex items-center
              justify-center
              text-white
              hover:bg-red-700
              transition cursor-pointer"
            >
              F
            </div>

            <div
              className="w-14 h-14
              rounded-full
              bg-zinc-900
              border border-red-900
              flex items-center
              justify-center
              text-white
              hover:bg-red-700
              transition cursor-pointer"
            >
              X
            </div>

            <div
              className="w-14 h-14
              rounded-full
              bg-zinc-900
              border border-red-900
              flex items-center
              justify-center
              text-white
              hover:bg-red-700
              transition cursor-pointer"
            >
              I
            </div>

          </div>

        </div>

      </div>

      {/* Bottom */}

      <div
        className="border-t
        border-zinc-800
        mt-16 pt-8
        text-center"
      >

        <p className="text-zinc-500">

          © 2026 RCB Fan Hub.
          Built with passion for RCB fans.

        </p>

      </div>

    </footer>

  );
};

export default Footer;