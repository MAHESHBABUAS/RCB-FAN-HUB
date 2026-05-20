import Particles from "react-tsparticles";

const ParticlesBackground = () => {

  return (

    <Particles

      id="tsparticles"

      options={{

        background: {
          color: {
            value: "#000000",
          },
        },

        fpsLimit: 120,

        particles: {

          color: {
            value: "#ff0000",
          },

          links: {
            color: "#ff0000",
            distance: 150,
            enable: true,
            opacity: 0.3,
            width: 1,
          },

          move: {
            direction: "none",
            enable: true,
            outModes: {
              default: "bounce",
            },
            random: false,
            speed: 1,
            straight: false,
          },

          number: {
            density: {
              enable: true,
              area: 800,
            },
            value: 50,
          },

          opacity: {
            value: 0.4,
          },

          shape: {
            type: "circle",
          },

          size: {
            value: {
              min: 1,
              max: 4,
            },
          },

        },

        detectRetina: true,

      }}

      className="fixed inset-0 -z-10"

    />

  );
};

export default ParticlesBackground;