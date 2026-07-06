import { OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import React from "react";
import Scene from "./components/Scene";
import {
  Bloom,
  EffectComposer,
  ToneMapping,
} from "@react-three/postprocessing";

const App = () => {
  return (
    <>
      <Canvas flat camera={{ fov: 35 }}>
        <OrbitControls />
        <ambientLight />
        <Scene />
        <EffectComposer>
          <Bloom
            // mipmapBlur
            intensity={1.9} // The bloom intensity.
            luminanceThreshold={0} // luminance threshold. Raise this value to mask out darker elements in the scene.
            luminanceSmoothing={0.2} // smoothness of the luminance threshold. Range is [0, 1]
            // blurPass={undefined} // A blur pass.
            // kernelSize={KernelSize.LARGE} // blur kernel size
            // mipmapBlur={false} // Enables or disables mipmap blur.
            // resolutionX={Resolution.AUTO_SIZE} // The horizontal resolution.
            // resolutionY={Resolution.AUTO_SIZE} // The vertical resolution.
          />
          {/* <ToneMapping adaptive /> */}
        </EffectComposer>
      </Canvas>
      <div className="w-full bg-red-500 p-32">
        <h1 className="text-white">Welcome to Geegal </h1>
      </div>
    </>
  );
};

export default App;
