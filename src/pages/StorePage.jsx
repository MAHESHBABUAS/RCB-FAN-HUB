import { useState } from "react";

import jersey from "../assets/store/jersey.png";
import cap from "../assets/store/cap.png";
import hoodie from "../assets/store/hoddy.png";

const products = [

  {
    name: "RCB Official Jersey",
    price: "₹4,999",
    image: jersey,
  },

  {
    name: "RCB Fan Cap",
    price: "₹999",
    image: cap,
  },

  {
    name: "RCB Hoodie",
    price: "₹2,499",
    image: hoodie,
  },

];

const StorePage = () => {

  const [added, setAdded] =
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
          RCB MERCHANDISE
        </p>

        <h1
          className="text-5xl md:text-7xl
          font-extrabold text-white
          mt-6"
        >

          FAN
          <span className="text-red-600">
            {" "}STORE
          </span>

        </h1>

      </div>

      {/* Product Cards */}

      <div
        className="max-w-7xl mx-auto
        grid grid-cols-1
        md:grid-cols-2
        lg:grid-cols-3
        gap-10"
      >

        {products.map((product, index) => (

          <div
            key={index}

            className="bg-zinc-900
            border border-red-900
            rounded-[35px]
            overflow-hidden
            hover:scale-105
            hover:border-red-500
            transition duration-500"
          >

            {/* Image */}

            <div
              className="bg-black
              h-[350px]
              flex items-center
              justify-center
              p-10"
            >

              <img
                src={product.image}

                alt={product.name}

                className="h-full
                object-contain"
              />

            </div>

            {/* Content */}

            <div className="p-8">

              <h2
                className="text-3xl
                font-bold text-white"
              >
                {product.name}
              </h2>

              <p
                className="text-red-500
                text-3xl font-bold
                mt-6"
              >
                {product.price}
              </p>

              {/* Button */}

              <button

                onClick={() =>
                  setAdded(true)
                }

                className="mt-8
                w-full
                bg-red-700
                hover:bg-red-600
                py-4 rounded-full
                text-white
                font-bold
                transition"
              >

                Add To Cart

              </button>

            </div>

          </div>

        ))}

      </div>

      {/* Popup */}

      {added && (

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

              Added To Cart

            </h1>

            <p
              className="text-zinc-400
              text-xl mt-6"
            >

              Product successfully added
              to your cart.

            </p>

            {/* Button */}

            <button

              onClick={() =>
                setAdded(false)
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

              Continue Shopping

            </button>

          </div>

        </div>

      )}

    </div>

  );
};

export default StorePage;