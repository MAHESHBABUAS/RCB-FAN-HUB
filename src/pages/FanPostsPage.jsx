import { useState } from "react";

const initialPosts = [

  {
    id: 1,
    user: "RCB Army",
    message:
      "Virat Kohli is the GOAT of IPL 🔥",
    likes: 124,
    comments: 32,
  },

  {
    id: 2,
    user: "Ee Sala Cup Namde",
    message:
      "This season belongs to RCB ❤️",
    likes: 98,
    comments: 20,
  },

  {
    id: 3,
    user: "Chinnaswamy Fan",
    message:
      "Best stadium atmosphere in IPL 🏟️",
    likes: 76,
    comments: 15,
  },

];

const FanPostsPage = () => {

  const [posts, setPosts] =
    useState(() => {

      const savedPosts =
        JSON.parse(
          localStorage.getItem("fanPosts")
        );

      return savedPosts?.length
        ? [...savedPosts, ...initialPosts]
        : initialPosts;

    });

  const handleLike = (id) => {

    const updatedPosts = posts.map((post) =>

      post.id === id

        ? {
            ...post,
            likes: post.likes + 1,
          }

        : post

    );

    setPosts(updatedPosts);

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
          FAN COMMUNITY
        </p>

        <h1
          className="text-5xl md:text-7xl
          font-extrabold text-white
          mt-6"
        >

          RCB
          <span className="text-red-600">
            {" "}FAN POSTS
          </span>

        </h1>

      </div>

      {/* Posts */}

      <div
        className="max-w-5xl mx-auto
        space-y-10"
      >

        {posts.map((post) => (

          <div
            key={post.id}

            className="bg-zinc-900
            border border-red-900
            rounded-[35px]
            p-10"
          >

            {/* User */}

            <h2
              className="text-3xl
              font-bold text-white"
            >
              {post.user}
            </h2>

            {/* Message */}

            <p
              className="text-zinc-300
              text-xl leading-9
              mt-6"
            >
              {post.message}
            </p>

            {/* Actions */}

            <div
              className="flex gap-8
              mt-10"
            >

              {/* Like */}

              <button

                onClick={() =>
                  handleLike(post.id)
                }

                className="bg-red-700
                hover:bg-red-600
                px-6 py-3
                rounded-full
                text-white
                font-semibold
                transition"
              >

                ❤️ {post.likes}

              </button>

              {/* Comments */}

              <div
                className="bg-black
                border border-red-900
                px-6 py-3
                rounded-full
                text-zinc-300"
              >

                💬 {post.comments}

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>

  );
};

export default FanPostsPage;