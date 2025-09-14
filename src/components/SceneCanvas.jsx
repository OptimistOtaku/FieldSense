import React, { useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import Drone from "./Drone";
import * as THREE from "three";


function Parcel({ coords, risk, id, onPick }) {
  // convert coords to shape
  const shape = new THREE.Shape(coords.map(([x,y]) => new THREE.Vector2(x,y)));
  const geom = new THREE.ShapeGeometry(shape);
  const color = new THREE.Color().setHSL((1-risk)*0.3, 1, 0.5); // red→green
  return (
    <mesh
      geometry={geom}
      rotation={[-Math.PI/2,0,0]}
      onClick={() => onPick({parcelId:id,risk})}
    >
      <meshStandardMaterial color={color} />
    </mesh>
  );
}

export default function SceneCanvas({ onPick }) {
  const [fields,setFields]=useState([]);
  useEffect(()=>{
    fetch("/fields.geojson").then(r=>r.json()).then(data=>{
      const arr = data.features.map(f=>({
        id:f.properties.id,
        risk:f.properties.risk,
        coords:f.geometry.coordinates[0]
      }));
      setFields(arr);
    });
  },[]);

  return (
    <Canvas camera={{ position:[6,6,6], fov:50 }}>
      <ambientLight intensity={0.6}/>
      <directionalLight position={[10,20,10]} intensity={1}/>
      {fields.map(f=>(
        <Parcel key={f.id} {...f} onPick={onPick}/>
      ))}
      <OrbitControls maxPolarAngle={Math.PI/2.1}/>
      <Drone />
      {/* <CinematicCamera /> */}
      {/* CinematicCamera removed since it's not exported from @react-three/drei */}
    </Canvas>
  );
}
