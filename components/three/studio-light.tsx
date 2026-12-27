"use client"

import { Environment, Lightformer } from "@react-three/drei"

/** Éclairage de studio calculé sur place, sans image HDR à télécharger. */
export default function StudioLight() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[4, 7, 6]} intensity={2.4} />
      <directionalLight position={[-6, 2, 4]} intensity={1.1} />
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={5} position={[0, 6, 2]} rotation={[Math.PI / 2, 0, 0]} scale={[9, 4, 1]} />
        <Lightformer form="rect" intensity={3.5} position={[6, 1.5, 3]} rotation={[0, -Math.PI / 2, 0]} scale={[5, 5, 1]} />
        <Lightformer form="rect" intensity={2.4} position={[-7, 1, 2]} rotation={[0, Math.PI / 2, 0]} scale={[2, 6, 1]} />
        <Lightformer form="ring" intensity={2.5} position={[-2, 2.5, 8]} rotation={[0, Math.PI, 0]} scale={2.2} />
      </Environment>
    </>
  )
}
