import stadium from "../assets/stadium.jpg";

const facilities = [

  "Premium Seating",

  "VIP Lounge",

  "Food Courts",

  "Parking Facility",

  "Live Big Screens",

  "Fan Merchandise Store",

];

const StadiumPage = () => {

  return (

    <div
      className="min-h-screen
      bg-black
      pt-36 pb-20"
    >

      {/* Hero */}

      <div
        className="max-w-7xl mx-auto
        px-6"
      >

        <div
          className="relative
          rounded-[40px]
          overflow-hidden"
        >

          <img
            src={stadium}

            alt="Stadium"

            className="w-full
            h-[500px]
            object-cover"
          />

          {/* Overlay */}

          <div
            className="absolute inset-0
            bg-black/60
            flex flex-col
            justify-center
            px-10"
          >

            <p
              className="text-red-500
              tracking-[6px]
              font-bold"
            >
              HOME OF RCB
            </p>

            <h1
              className="text-6xl md:text-8xl
              font-extrabold text-white
              mt-6"
            >

              CHINNASWAMY
              <span className="text-red-600">
                {" "}STADIUM
              </span>

            </h1>

          </div>

        </div>

      </div>

      {/* Details */}

      <div
        className="max-w-6xl mx-auto
        px-6 mt-24"
      >

        <div
          className="grid grid-cols-1
          md:grid-cols-3
          gap-10"
        >

          {/* Capacity */}

          <div
            className="bg-zinc-900
            border border-red-900
            rounded-[35px]
            p-10 text-center"
          >

            <h1
              className="text-5xl
              font-extrabold text-white"
            >
              40,000+
            </h1>

            <p
              className="text-zinc-400
              text-xl mt-5"
            >
              Seating Capacity
            </p>

          </div>

          {/* Location */}

          <div
            className="bg-zinc-900
            border border-red-900
            rounded-[35px]
            p-10 text-center"
          >

            <h1
              className="text-5xl
              font-extrabold text-white"
            >
              Bengaluru
            </h1>

            <p
              className="text-zinc-400
              text-xl mt-5"
            >
              Karnataka, India
            </p>

          </div>

          {/* Atmosphere */}

          <div
            className="bg-zinc-900
            border border-red-900
            rounded-[35px]
            p-10 text-center"
          >

            <h1
              className="text-5xl
              font-extrabold text-white"
            >
              🔥
            </h1>

            <p
              className="text-zinc-400
              text-xl mt-5"
            >
              Best Fan Atmosphere
            </p>

          </div>

        </div>

      </div>

      {/* Facilities */}

      <div
        className="max-w-5xl mx-auto
        px-6 mt-24"
      >

        <h2
          className="text-5xl
          font-extrabold text-white
          text-center"
        >

          STADIUM
          <span className="text-red-600">
            {" "}FACILITIES
          </span>

        </h2>

        <div
          className="grid grid-cols-1
          md:grid-cols-2
          gap-8 mt-16"
        >

          {facilities.map((facility, index) => (

            <div
              key={index}

              className="bg-zinc-900
              border border-red-900
              rounded-[30px]
              p-8
              text-white text-2xl
              font-semibold"
            >

              ✅ {facility}

            </div>

          ))}

        </div>

      </div>

    </div>

  );
};

export default StadiumPage;