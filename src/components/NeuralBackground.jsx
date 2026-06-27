import { useCallback } from "react";
import Particles from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

export default function NeuralBackground() {
  const particlesInit = useCallback(async (engine) => {
    await loadSlim(engine);
  }, []);

  return (
    <Particles
      id="tsparticles"
      init={particlesInit}
      className="absolute inset-0 -z-10"
      options={{
        fpsLimit: 60,

        particles: {
          number: {
            value: 80,
          },

          color: {
            value: ["#00f2fe", "#7f00ff"],
          },

          links: {
            enable: true,
            distance: 150,
            color: "#00f2fe",
            opacity: 0.4,
            width: 1,
          },

          move: {
            enable: true,
            speed: 1.5,
          },

          size: {
            value: {
              min: 1,
              max: 4,
            },
          },

          opacity: {
            value: 0.5,
          },
        },

        interactivity: {
          events: {
            onHover: {
              enable: true,
              mode: "grab",
            },
          },

          modes: {
            grab: {
              distance: 200,
              links: {
                opacity: 1,
              },
            },
          },
        },
      }}
    />
  );
}