import { Link } from "react-router-dom";

import logo from "../assets/rcb-logo-new.png";

const Navbar = () => {

  return (

    <nav
      className="fixed top-0
      w-full z-50
      bg-[#0a0a0a]/95
      border-b border-red-900
      backdrop-blur-md"
    >

      <div
        className="max-w-7xl
        mx-auto
        flex items-center
        justify-between
        px-6 py-4"
      >

        {/* Left */}

        <Link
          to="/"

          className="flex
          items-center
          gap-4"
        >

          <img
            src={logo}

            alt="RCB"

            className="w-16"
          />

          <div>

            <h1
              className="text-3xl
              font-extrabold
              text-white"
            >

              RCB
              <span className="text-red-600">
                {" "}FAN HUB
              </span>

            </h1>

            <p
              className="text-red-500
              text-xs
              tracking-[5px]"
            >

              #PLAYBOLD

            </p>

          </div>

        </Link>

        {/* Right */}

        <ul
          className="hidden lg:flex
          items-center
          gap-8
          text-white
          font-semibold"
        >

          <Link to="/">
            <li className="hover:text-red-500 transition">
              Home
            </li>
          </Link>

          <Link to="/squad">
            <li className="hover:text-red-500 transition">
              Squad
            </li>
          </Link>

          <Link to="/matches">
            <li className="hover:text-red-500 transition">
              Matches
            </li>
          </Link>

          <Link to="/stats">
            <li className="hover:text-red-500 transition">
              Stats
            </li>
          </Link>

          <Link to="/tickets">
            <li className="hover:text-red-500 transition">
              Tickets
            </li>
          </Link>

          <Link to="/store">
            <li className="hover:text-red-500 transition">
              Shop
            </li>
          </Link>

          <Link to="/fan-posts">
            <li className="hover:text-red-500 transition">
              Fan Posts
            </li>
          </Link>

          <Link to="/stadium">
            <li className="hover:text-red-500 transition">
              Stadium
            </li>
          </Link>

          <Link to="/fan-form">
            <li className="hover:text-red-500 transition">
              Fan Form
            </li>
          </Link>

        </ul>

      </div>

    </nav>

  );
};

export default Navbar;