import { useState } from "react";

const FanFormPage = () => {

  const [submitted, setSubmitted] =
    useState(false);

  const [name, setName] =
    useState("");

  const [message, setMessage] =
    useState("");

  const handleSubmit = (e) => {

    e.preventDefault();

    const newPost = {

      id: Date.now(),

      user: name,

      message: message,

      likes: 0,

      comments: 0,

    };

    // Get existing posts

    const existingPosts =
      JSON.parse(
        localStorage.getItem("fanPosts")
      ) || [];

    // Add new post

    existingPosts.unshift(newPost);

    // Save posts

    localStorage.setItem(
      "fanPosts",
      JSON.stringify(existingPosts)
    );

    setSubmitted(true);

    // Clear form

    setName("");
    setMessage("");

  };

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
          RCB FAN FORM
        </p>

        <h1
          className="text-5xl md:text-7xl
          font-extrabold text-white
          mt-6"
        >

          JOIN THE
          <span className="text-red-600">
            {" "}FAN CLUB
          </span>

        </h1>

      </div>

      {/* Form */}

      <form

        onSubmit={handleSubmit}

        className="max-w-3xl mx-auto
        bg-zinc-900
        border border-red-900
        rounded-[40px]
        p-10 space-y-8"
      >

        {/* Name */}

        <div>

          <label
            className="block
            text-white text-xl
            mb-4"
          >
            Full Name
          </label>

          <input
            type="text"

            placeholder="Enter your name"

            required

            value={name}

            onChange={(e) =>
              setName(e.target.value)
            }

            className="w-full
            bg-black
            border border-zinc-700
            rounded-2xl
            px-6 py-4
            text-white
            outline-none
            focus:border-red-500"
          />

        </div>

        {/* Email */}

        <div>

          <label
            className="block
            text-white text-xl
            mb-4"
          >
            Email Address
          </label>

          <input
            type="email"

            placeholder="Enter your email"

            required

            className="w-full
            bg-black
            border border-zinc-700
            rounded-2xl
            px-6 py-4
            text-white
            outline-none
            focus:border-red-500"
          />

        </div>

        {/* Favorite Player */}

        <div>

          <label
            className="block
            text-white text-xl
            mb-4"
          >
            Favorite Player
          </label>

          <select

            className="w-full
            bg-black
            border border-zinc-700
            rounded-2xl
            px-6 py-4
            text-white
            outline-none
            focus:border-red-500"
          >

            <option>
              Virat Kohli
            </option>

            <option>
              Tim David
            </option>

            <option>
              Josh Hazlewood
            </option>

            <option>
              Krunal Pandya
            </option>

          </select>

        </div>

        {/* Message */}

        <div>

          <label
            className="block
            text-white text-xl
            mb-4"
          >
            Fan Message
          </label>

          <textarea

            rows="5"

            placeholder="Write your message..."

            required

            value={message}

            onChange={(e) =>
              setMessage(e.target.value)
            }

            className="w-full
            bg-black
            border border-zinc-700
            rounded-2xl
            px-6 py-4
            text-white
            outline-none
            focus:border-red-500"
          ></textarea>

        </div>

        {/* Button */}

        <button

          type="submit"

          className="w-full
          bg-red-700
          hover:bg-red-600
          py-5 rounded-full
          text-white
          text-xl
          font-bold
          transition"
        >

          Submit Form

        </button>

      </form>

      {/* Success Popup */}

      {submitted && (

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

            {/* Icon */}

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

              Form Submitted

            </h1>

            <p
              className="text-zinc-400
              text-xl mt-6"
            >

              Your fan post has been added
              successfully 🔥

            </p>

            {/* Button */}

            <button

              onClick={() =>
                setSubmitted(false)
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

export default FanFormPage;