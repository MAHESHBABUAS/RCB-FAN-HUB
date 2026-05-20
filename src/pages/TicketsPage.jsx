import { useState } from "react";

const tickets = [

  {
    match: "RCB vs CSK",
    stadium: "Chinnaswamy Stadium",
    date: "25 May 2026",
    price: "₹2,499",
  },

  {
    match: "RCB vs MI",
    stadium: "Wankhede Stadium",
    date: "30 May 2026",
    price: "₹3,199",
  },

  {
    match: "RCB vs KKR",
    stadium: "Eden Gardens",
    date: "4 June 2026",
    price: "₹2,799",
  },

];

const TicketsPage = () => {

  const [booked, setBooked] =
    useState(false);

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
          MATCH TICKETS
        </p>

        <h1
          className="text-5xl md:text-7xl
          font-extrabold text-white
          mt-6"
        >

          BOOK
          <span className="text-red-600">
            {" "}TICKETS
          </span>

        </h1>

      </div>

      {/* Ticket Cards */}

      <div
        className="max-w-6xl mx-auto
        grid grid-cols-1
        md:grid-cols-2
        lg:grid-cols-3
        gap-10"
      >

        {tickets.map((ticket, index) => (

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

            {/* Match */}

            <h1
              className="text-4xl
              font-extrabold text-white"
            >
              {ticket.match}
            </h1>

            {/* Stadium */}

            <p
              className="text-zinc-400
              text-lg mt-8"
            >
              📍 {ticket.stadium}
            </p>

            {/* Date */}

            <p
              className="text-zinc-400
              text-lg mt-4"
            >
              📅 {ticket.date}
            </p>

            {/* Price */}

            <h2
              className="text-5xl
              font-extrabold
              text-red-500 mt-10"
            >
              {ticket.price}
            </h2>

            {/* Button */}

            <button

              onClick={() =>
                setBooked(true)
              }

              className="mt-10
              w-full
              bg-red-700
              hover:bg-red-600
              py-4 rounded-full
              text-white
              font-bold
              transition"
            >

              Book Ticket

            </button>

          </div>

        ))}

      </div>

      {/* Booking Popup */}

      {booked && (

        <div
          className="fixed inset-0
          bg-black/80
          flex items-center
          justify-center
          z-50 px-6"
        >

          <div
            className="bg-zinc-900
            border border-red-900
            rounded-[40px]
            p-12
            max-w-xl w-full
            text-center"
          >

            {/* Tick */}

            <div
              className="w-28 h-28
              rounded-full
              bg-green-600
              flex items-center
              justify-center
              text-6xl text-white
              mx-auto"
            >

              ✓

            </div>

            {/* Text */}

            <h1
              className="text-5xl
              font-extrabold text-white
              mt-10"
            >

              Booking Successful

            </h1>

            <p
              className="text-zinc-400
              text-xl mt-6
              leading-8"
            >

              Your ticket has been successfully
              booked for the upcoming RCB match.

            </p>

            {/* Close */}

            <button

              onClick={() =>
                setBooked(false)
              }

              className="mt-10
              bg-red-700
              hover:bg-red-600
              px-10 py-4
              rounded-full
              text-white
              font-bold
              transition"
            >

              Close

            </button>

          </div>

        </div>

      )}

    </div>

  );
};

export default TicketsPage;