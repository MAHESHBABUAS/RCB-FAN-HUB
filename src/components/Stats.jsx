import { motion } from "framer-motion";
import {
  FaTrophy,
  FaFire,
  FaUsers,
  FaBolt,
} from "react-icons/fa";

const stats = [
  {
    icon: <FaTrophy />,
    number: "3",
    title: "Final Appearances",
  },

  {
    icon: <FaFire />,
    number: "280+",
    title: "Total Sixes",
  },

  {
    icon: <FaUsers />,
    number: "18M+",
    title: "RCB Fans",
  },

  {
    icon: <FaBolt />,
    number: "210",
    title: "Highest Score",
  },
];

const Stats = () => {
  return (
    <section
      className="relative py-28 px-6
      bg-gradient-to-b
      from-black via-zinc-950 to-black"
    >

      {/* Background Glow */}

      <div
        className="absolute top-0 left-1/2
        -translate-x-1/2
        w-[700px] h-[700px]
        bg-red-700/10 blur-[150px]"
      ></div>

      {/* Heading */}

      <div className="relative z-10 text-center mb-20">

        <h1
          className="text-5xl md:text-7xl
          font-extrabold text-white"
        >
          RCB
          <span className="text-red-600">
            {" "}DOMINATION
          </span>
        </h1>

        <p className="text-zinc-400 mt-6 text-lg">
          Stats that define the Royal Challengers legacy
        </p>

      </div>

      {/* Cards */}

      <div
        className="relative z-10
        grid grid-cols-1
        sm:grid-cols-2
        lg:grid-cols-4
        gap-10"
      >

        {stats.map((item, index) => (

          <motion.div
            key={index}

            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}

            transition={{
              duration: 0.6,
              delay: index * 0.2,
            }}

            viewport={{ once: true }}

            className="group relative
            bg-zinc-900/70
            backdrop-blur-lg
            border border-red-900
            rounded-[30px]
            p-10 text-center
            overflow-hidden
            hover:-translate-y-3
            hover:border-red-500
            transition duration-500
            hover:shadow-[0_0_40px_rgba(255,0,0,0.3)]"
          >

            {/* Hover Glow */}

            <div
              className="absolute inset-0
              bg-gradient-to-t
              from-red-800/20
              to-transparent
              opacity-0
              group-hover:opacity-100
              transition duration-500"
            ></div>

            {/* Icon */}

            <div
              className="relative z-10
              text-6xl text-red-600
              flex justify-center"
            >
              {item.icon}
            </div>

            {/* Number */}

            <h2
              className="relative z-10
              text-6xl font-extrabold
              text-white mt-8"
            >
              {item.number}
            </h2>

            {/* Title */}

            <p
              className="relative z-10
              text-zinc-400 mt-5 text-lg"
            >
              {item.title}
            </p>

          </motion.div>

        ))}

      </div>

    </section>
  );
};

export default Stats;