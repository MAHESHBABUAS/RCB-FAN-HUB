const timeline = [

  {

    year: "2008",

    title: "RCB Founded",

    description:
      "Royal Challengers Bengaluru officially entered the IPL.",

  },

  {

    year: "2011",

    title: "Champions League Final",

    description:
      "RCB reached the Champions League T20 Final.",

  },

  {

    year: "2016",

    title: "Virat Kohli Peak Season",

    description:
      "Virat scored 973 runs in one IPL season.",

  },

  {

    year: "2024",

    title: "Historic Comeback",

    description:
      "RCB made an incredible playoff comeback.",

  },

];

const Timeline = () => {

  return (

    <section
      className="bg-black
      py-32 px-6"
    >

      {/* Heading */}

      <div className="text-center mb-24">

        <p
          className="text-red-500
          tracking-[6px]
          font-bold"
        >
          RCB HISTORY
        </p>

        <h1
          className="text-5xl md:text-7xl
          font-extrabold text-white
          mt-6"
        >

          THE
          <span className="text-red-600">
            {" "}JOURNEY
          </span>

        </h1>

      </div>

      {/* Timeline */}

      <div
        className="relative
        max-w-5xl mx-auto"
      >

        {/* Center Line */}

        <div
          className="absolute
          left-1/2 top-0
          -translate-x-1/2
          w-1 h-full
          bg-red-700"
        ></div>

        {/* Items */}

        <div className="space-y-24">

          {timeline.map((item, index) => (

            <div
              key={index}

              className={`
                relative flex items-center
                ${index % 2 === 0
                  ? "justify-start"
                  : "justify-end"}
              `}
            >

              {/* Card */}

              <div
                className="w-full md:w-[45%]
                bg-zinc-900
                border border-red-900
                rounded-[30px]
                p-8"
              >

                <h3
                  className="text-red-500
                  text-2xl font-bold"
                >
                  {item.year}
                </h3>

                <h2
                  className="text-3xl
                  font-bold text-white
                  mt-4"
                >
                  {item.title}
                </h2>

                <p
                  className="text-zinc-400
                  mt-5 leading-8"
                >
                  {item.description}
                </p>

              </div>

              {/* Dot */}

              <div
                className="absolute
                left-1/2 top-1/2
                -translate-x-1/2
                -translate-y-1/2
                w-8 h-8
                rounded-full
                bg-red-600
                border-4 border-black"
              ></div>

            </div>

          ))}

        </div>

      </div>

    </section>

  );
};

export default Timeline;