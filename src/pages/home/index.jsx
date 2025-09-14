import React, { useRef, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import Hexagon from "../../components/Hexagon";

import CyberKentAiraport from "../../assets/images/CyberkentAiraport.png";
import CyberKentBank from "../../assets/images/CyberkentBank.png";
import CyberKentBogi from "../../assets/images/CyberkentBogi.png";
import CyberkentElektr from "../../assets/images/CyberkentElektr.png";
import CyberkentIssiqlik from "../../assets/images/CyberkentIssiqlik.png";
import CyberkentPizza from "../../assets/images/cyberkentPizza.png";
import CyberkentPoezd from "../../assets/images/CyberkentPoezd.png";
import CyberkentReklama from "../../assets/images/CyberkentReklama.jpg";
import CyberkentShamol from "../../assets/images/CyberkentShamol.png";

import {
  TashkentTower,
  AmirTemurStatue,
  NestOne,
  ModernHouse,
  Tree,
  Ferris,
  Stadium,
  RealisticTree,
  UzbekistanHotel,
  MiniStadium,
  BlueGrass,
  RedGrass,
  Humo,
  HumoTwo,
  Fantan,
  Nbu,
  OliyMajlis,
  Build,
  BuildOne,
  Hilton,
  Chorsu,
  BuildTwo,
  BuildThree,
  BuildFour,
  BuildFive,
  Disnay,
  Antracion,
  AntracionOne,
  Boeing767,
  Airport,
  AirportTower,
  Aes,
  WindTurbine,
  Mountain,
  Juniper,
  Building,
  Fountain,
  RoadPath,
  SemiCircleRoad,
  RoadWhite,
  Grass,
  GrassOne,
  RoadPath1,
  GrassTwo,
  Basseyn,
  TreeGrove,
  Banner,
  Billboard,
  Railway,
  HalfCircleRailway,
  Train,
  BuildingTwo
} from "../../models/";

import { CarOnRoad } from "../../anim/";
import Trapetsiya from "../../models/trapetsiya";

function RotatingGroup({ children }) {
  const groupRef = useRef();
  const isDragging = useRef(false);
  const lastX = useRef(0);
  const rotationZ = useRef(0);

  useEffect(() => {
    function onMouseDown(e) {
      if (e.button === 0) {
        isDragging.current = true;
        lastX.current = e.clientX;
      }
    }
    function onMouseUp() { isDragging.current = false; }
    function onMouseMove(e) {
      if (isDragging.current) {
        const deltaX = e.clientX - lastX.current;
        lastX.current = e.clientX;
        rotationZ.current += deltaX * 0.01;
      }
    }

    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);
    window.addEventListener("mousemove", onMouseMove);

    return () => {
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  useEffect(() => {
    const frame = () => {
      if (groupRef.current) {
        groupRef.current.rotation.z = rotationZ.current;
      }
      requestAnimationFrame(frame);
    };
    frame();
  }, []);

  return <group ref={groupRef}>{children}</group>;
}

const Home = () => {
  const [activeHex, setActiveHex] = useState(null);

  const handleHexagonSelect = (hexagon) => {
    if (activeHex === hexagon) {
      setActiveHex(null);
    } else {
      setActiveHex(hexagon);
    }
  };

  return (
    <div className="home">
      <div className="container">
        <Canvas
          style={{ height: "100vh", position: "relative", zIndex: 1000 }}
          camera={{ position: [0, -50, 15], fov: 35 }}
        >
          <ambientLight intensity={0.5} />
          <directionalLight position={[60, -30, 10]} intensity={1} />

          <RotatingGroup>
            <group position={[0, 2, 0]}>
              {/* <Hexagon
                position={[-19.8, -4.4, 0]}
                height={3}
                imageUrl={CyberkentElektr}
                isActive={activeHex === "elektr" ? true : activeHex === null ? null : false}
                onSelect={() => handleHexagonSelect("elektr")}
              >
                <NestOne scale={0.3} h={.1} position={[-.8, -3, 5]} rotation={[Math.PI / 2, 1.6, 0]} />
                <Hilton scale={3} h={0.8} position={[3.3, 0, 0]} rotation={[Math.PI / 2, 0, 0]} />
                <Build scale={0.08} h={0} position={[1.4, 3, 0]} rotation={[Math.PI / 2, 1.5, 0]} />
                <BuildOne scale={0.04} h={0} position={[-4, 0, 0]} rotation={[Math.PI / 2, 1.5, 0]} />
                <BuildOne scale={0.04} h={0} position={[-2, 3.4, 0]}  rotation={[Math.PI / 2, .7, 0]} />
                <SemiCircleRoad rotation={[Math.PI / 1, 0, 2]} h={0.1} radius={2} width={0.4} position={[0, .5, 0]} />
                <RoadPath rotation={[Math.PI / 1, 0, 0.159]} h={0.1} width={0.4} position={[-1, -1.25, 0]} points={[[0, 0], [4, 0.9], [5,1.4]]} />
                <RoadPath rotation={[Math.PI / 1, 0, 2.4]} h={0.1} width={0.4} position={[3.5, 3.05, 0]} points={[[0, 0], [2, 0.9], [3, 2]]} />

                <GrassTwo scale={2} h={0.05} position={[-0.2, 2.4, 0]} rotation={[Math.PI / 2, 0, 0]} />
                <GrassTwo scale={2} h={0.05} position={[-0.1, 2.4, 0]} rotation={[Math.PI / 2, 0, 0]} />
                <GrassTwo scale={2} h={0.05} position={[-0.15, 2.4, 0]} rotation={[Math.PI / 2, 0, 0]} />
                <GrassTwo scale={2} h={0.05} position={[-0.25, 2.4, 0]} rotation={[Math.PI / 2, 0, 0]} />
                <Tree scale={2} position={[-0.25, 1.8, 0]} />



                <GrassTwo scale={2} h={0.05} position={[-1, .4, 0]} rotation={[Math.PI / 2, 0, 0]} />
                <GrassTwo scale={2} h={0.05} position={[-1, 0.5, 0]} rotation={[Math.PI / 2, 0, 0]} />
                <GrassTwo scale={2} h={0.05} position={[-1.1, 0.5, 0]} rotation={[Math.PI / 2, 0, 0]} />
                <GrassTwo scale={2} h={0.05} position={[-1, .45, 0]} rotation={[Math.PI / 2, 0, 0]} />
                <Tree scale={2} position={[-1, 0, 0]} />
                <Basseyn rotation={[Math.PI / 1, 0, 2.4]} h={0.1} width={0.8} position={[2.5, .5, 0]} points={[[0, 0], [2, 0.9], [1, 2]]} />

                <Tree scale={1.1} position={[2.7, -3.2, 0]} />
                <Tree scale={1.1} position={[1.7, -2.8, 0]} />
                <Tree scale={1.1} position={[0.8, -2.4, 0]} />
                <Tree scale={1.1} position={[-0.2, -1.9, 0]} />
                <Tree scale={1.1} position={[-1.2, -1.5, 0]} />
                <Tree scale={1.1} position={[-2, -0.9, 0]} />
                <Tree scale={1.1} position={[-2.4, -0.3, 0]} />
                <Tree scale={1.1} position={[-2.4, 0.4, 0]} />
                <Tree scale={1.1} position={[-2.3, 1.2, 0]} />
                <Tree scale={1.1} position={[-1.9, 2, 0]} />
                <Tree scale={1.1} position={[-1.3, 2.6, 0]} />
                <Tree scale={1.1} position={[-0.5, 2.9, 0]} />
                <Tree scale={1.1} position={[0.5, 2.9, 0]} />
                <Tree scale={1.1} position={[1.5, 2.9, 0]} />
                <Tree scale={1.1} position={[2.5, 3.2, 0]} />




                <TreeGrove scale={.015} position={[2.5, -1, 0]} rotation={[Math.PI/2, 0, 0]} />


                <Tree scale={1.1} position={[-3.4, 1.2, 0]} />
                <Tree scale={1.1} position={[-3.2, 1.7, 0]} />
                <Tree scale={1.1} position={[-3, 2.2, 0]} />
                <Tree scale={1.1} position={[-3.8, 1.3, 0]} />
                <Tree scale={1.1} position={[-3.6, 1.8, 0]} />
                <Tree scale={1.1} position={[-3.4, 2.3, 0]} />
              

                <Tree scale={1.1} position={[-3, -2.4, 0]} />
                <Tree scale={1.1} position={[-3.2, -2, 0]} />
                <Tree scale={1.1} position={[-3.4, -1.6, 0]} />
                <Tree scale={1.1} position={[-3.6, -1.2, 0]} />
                <Tree scale={1.1} position={[-4, -1.3, 0]} />
                <Tree scale={1.1} position={[-3.8, -1.7, 0]} />
                <Tree scale={1.1} position={[-3.6, -2.1, 0]} />
                <Tree scale={1.1} position={[-3.4, -2.5, 0]} />
                <Tree scale={1.1} position={[-3.2, -2.9, 0]} />
              </Hexagon>

              <Hexagon
                position={[-12, -9, 0]}
                height={3}
                imageUrl={CyberkentPizza}
                isActive={activeHex === "pizza" ? true : activeHex === null ? null : false}
                onSelect={() => handleHexagonSelect("pizza")}
              >

                <Chorsu scale={0.030} h={.2} position={[0, .5, 0]} rotation={[Math.PI / 2, 0, 0]} />
                <Fantan scale={0.0009} h={0} position={[0, -1.6, 0]} rotation={[Math.PI / 2, 0, 0]} />
                <BuildThree scale={0.04} h={0} position={[3, 2.5, 0]} rotation={[Math.PI / 2, .5, 0]} />
                <BuildTwo scale={0.07} h={0} position={[0, 5.4, 0]} rotation={[Math.PI / 2, 1.5, 0]} />
                <BuildFour scale={0.5} h={0} position={[-3, -2.2, 0]} rotation={[Math.PI / 2, 2, 0]} />
                <BuildFour scale={0.6} h={0} position={[1, -3.5, 0]} rotation={[Math.PI / 2, 3, 0]} />
                <BuildFive scale={0.1} h={.1} position={[-3, 1.8, 0]} rotation={[Math.PI / 2, 1, 0]} />
                <RoadPath rotation={[Math.PI / 1, 0, 4.3]} h={0.1} width={0.4} position={[2.3, 0.5, 0]} points={[[0, 0], [2, 0], [4, 1]]} />
                <SemiCircleRoad rotation={[Math.PI / 1, 0, -.5]} h={0.1} radius={2.5} width={0.4} position={[0, -.5, 0]} />
                <RoadPath rotation={[Math.PI / 1, 0, 0.7]} h={0.1} width={0.4} position={[-4.6, 1.6, 0]} points={[[0, 0], [1, 0], [4,1]]} />


                
                <GrassTwo scale={2.5} h={0.05} position={[-1, -1, 0]} rotation={[Math.PI / 2, 0, 0]} />
                <GrassTwo scale={2.5} h={0.05} position={[-1, -1.05, 0]} rotation={[Math.PI / 2, 0, 0]} />
                <GrassTwo scale={2.5} h={0.05} position={[-1.1, -1.05, 0]} rotation={[Math.PI / 2, 0, 0]} />
                <GrassTwo scale={2.5} h={0.05} position={[-1, -1.045, 0]} rotation={[Math.PI / 2, 0, 0]} />
                <GrassTwo scale={2.5} h={0.05} position={[-1.05, -1.045, 0]} rotation={[Math.PI / 2, 0, 0]} />
                <GrassTwo scale={2.5} h={0.05} position={[-1.05, -1, 0]} rotation={[Math.PI / 2, 0, 0]} />
                <Tree scale={2} position={[-1, -1.4, 0]} />

                <GrassTwo scale={2.5} h={0.05} position={[1, -1, 0]} rotation={[Math.PI / 2, 0, 0]} />
                <GrassTwo scale={2.5} h={0.05} position={[1, -1.05, 0]} rotation={[Math.PI / 2, 0, 0]} />
                <GrassTwo scale={2.5} h={0.05} position={[1.1, -1.05, 0]} rotation={[Math.PI / 2, 0, 0]} />
                <GrassTwo scale={2.5} h={0.05} position={[1, -1.045, 0]} rotation={[Math.PI / 2, 0, 0]} />
                <GrassTwo scale={2.5} h={0.05} position={[1.05, -1.045, 0]} rotation={[Math.PI / 2, 0, 0]} />
                <GrassTwo scale={2.5} h={0.05} position={[1.05, -1, 0]} rotation={[Math.PI / 2, 0, 0]} />
                <Tree scale={2} position={[1, -1.4, 0]} />


         
                <Tree scale={1.1} position={[-2.5, -4, 0]} />
                <Tree scale={1.1} position={[-3, -3, 0]} />
                <Tree scale={1.1} position={[-3.5, -2, 0]} />
                <Tree scale={1.1} position={[-4, -1, 0]} />
                <Tree scale={1.1} position={[-4.5, 0.1, 0]} />
                <Tree scale={1.1} position={[-4.6, 1, 0]} />
                <Tree scale={1.1} position={[-3.9, 2, 0]} />
                <Tree scale={1.1} position={[-3.3, 3, 0]} />
                <Tree scale={1.1} position={[-2.6, 4, 0]} />
                <Tree scale={1.1} position={[-1.6, 4.3, 0]} />
                <Tree scale={1.1} position={[-.6, 4.3, 0]} />
                <Tree scale={1.1} position={[.6, 4.3, 0]} />
                <Tree scale={1.1} position={[1.9, 4.3, 0]} />
                <Tree scale={1.1} position={[2.6, 4.3, 0]} />
                <Tree scale={1.1} position={[3.1, 3.2, 0]} />
                <Tree scale={1.1} position={[3.6, 2, 0]} />
                <Tree scale={1.1} position={[4.1, .8, 0]} />
                <Tree scale={1.1} position={[4.8, 0, 0]} />


                <Tree scale={1.1} position={[-2.6, 1.2, 0]} />
                <Tree scale={1.1} position={[-2.3, 1.6, 0]} />
                <Tree scale={1.1} position={[-2, 2, 0]} />
                <Tree scale={1.1} position={[-1.7, 2.4, 0]} />
                <Tree scale={1.1} position={[-1.4, 2.8, 0]} />
                <Tree scale={1.1} position={[-1.1, 3.2, 0]} />
              </Hexagon>

              <Hexagon
                position={[-12, 9, 0]}
                height={3}
                isActive={activeHex === "transport" ? true : activeHex === null ? null : false}
                onSelect={() => handleHexagonSelect("transport")}
              >

                <Stadium scale={0.019} h={0.1} position={[1.8, 4.1, 0]} />
                <HumoTwo scale={1.5} h={0.5} position={[-3, 2, 0]} rotation={[Math.PI/2, 5.5, 0]} />
                <Tree scale={1} position={[-2, 1, 0]} />
                <Tree scale={1.3} position={[-2, 3, 0]} />
                <Tree scale={1.5} position={[1, 2, 0]} />
                <Tree scale={1.5} position={[2, 3, 0]} />
                <Tree scale={1.1} position={[-1, 3.5, 0]} />
                <Tree scale={1.1} position={[-2,  -1, 0]} />
                <Tree scale={1.1} position={[-3, 0, 0]} />
                <Tree scale={1.1} position={[-2, -2, 0]} />
                <Tree scale={1.1} position={[-2.5, -4, 0]} />
                <Tree scale={1.1} position={[-3, -3, 0]} />
                <Tree scale={1.1} position={[-3.5, -2, 0]} />
                <Tree scale={1.1} position={[-4, -1, 0]} />
                <Tree scale={1.1} position={[-4.5, 0.1, 0]} />
                <Tree scale={1.1} position={[-4.6, 1, 0]} />
                <Tree scale={1.1} position={[-3.9, 2, 0]} />
                <Tree scale={1.1} position={[-3.3, 3, 0]} />
                <Tree scale={1.1} position={[-2.6, 4, 0]} />
                <Tree scale={1.1} position={[-1.6, 4.3, 0]} />
                <Tree scale={1.1} position={[-.6, 4.3, 0]} />
                <Tree scale={1.1} position={[.6, 4.3, 0]} />
                <Tree scale={1.1} position={[1.6, 4.3, 0]} />
                <Tree scale={1.1} position={[2.6, 4.3, 0]} />
                <Tree scale={1.1} position={[3.1, 3.2, 0]} />
                <Tree scale={1.1} position={[3.6, 2, 0]} />
                <Tree scale={1.1} position={[4.1, .8, 0]} />
                <Tree scale={1.1} position={[4.8, 0, 0]} />


                <Tree scale={1.1} position={[-1, 2.3, 0]} />
                <Tree scale={1.1} position={[2.6, 4.3, 0]} />
                <Tree scale={1.1} position={[3.1, 3.2, 0]} />
                <Tree scale={1.1} position={[3.6, 2, 0]} />

                <RedGrass scale={0.03} h={0} position={[1, -4, 0]} rotation={[Math.PI / 2, 0, 0]} />

                <BlueGrass scale={0.03} h={0} position={[1, -3.3, 0]} rotation={[Math.PI / 2, 0, 0]} />

                <MiniStadium scale={0.033} h={0} position={[1, -4, 0]} rotation={[Math.PI / 2, 7.854, 0]} />

                <RedGrass scale={0.03} h={0} position={[-1.1, -3.7, 0]} rotation={[Math.PI / 2, 0, 0]} />
                <RoadPath rotation={[Math.PI / 1, 0, 3]} h={0.05} width={0.4} position={[3.8, 0.3, 0]} points={[[0, 0], [2, 1.8], [4, 1], [6,-4]]} />
                <RoadPath rotation={[Math.PI / 1, 0, 0]} h={0.05} width={0.4} position={[3.4, 0.6, 0]} points={[[0, 0], [1.2, 1], [2, 1.3]]} />



            
                <GrassOne scale={0.01} h={0} position={[-12.68, 6.8, 0]} rotation={[Math.PI / 2, .51, 0]} />
                <GrassOne scale={0.005} h={0} position={[-7.71, 1, 0]} rotation={[Math.PI / 2, .53, 0]} />
                <GrassOne scale={0.005} h={0} position={[-6.7, 2, 0]} rotation={[Math.PI / 2, .53, 0]} />
                <GrassOne scale={0.005} h={0} position={[-5.3, 2, 0]} rotation={[Math.PI / 2, .2, 0]} />
                <GrassOne scale={0.005} h={0} position={[-7.15, 0, 0]} rotation={[Math.PI / 2, .53, 0]} />
                <GrassOne scale={0.003} h={0} position={[-5.25, -2, 0]} rotation={[Math.PI / 2, .53, 0]} />
                <GrassOne scale={0.003} h={0} position={[-3.6, -1, 0]} rotation={[Math.PI / 2, .02, 0]} />
                <GrassOne scale={0.01} h={0} position={[-13.8, 4.2, 0]} rotation={[Math.PI / 2, 1.025, 0]} />
                <GrassOne scale={0.01} h={0} position={[-14, -1.8, 0]} rotation={[Math.PI / 2, 1.3, 0]} />
                <GrassOne scale={0.01} h={0} position={[-12.5, 4.1, 0]} rotation={[Math.PI / 2, 1.025, 0]} />
                <GrassOne scale={0.01} h={0} position={[-15, 2.4, 0]} rotation={[Math.PI / 2, 1.01, 0]} />
                <GrassOne scale={0.01} h={0} position={[-3.55, 14, 0]} rotation={[Math.PI / 2, 0, 0]} />
                <GrassOne scale={0.01} h={0} position={[-5.8, 14, 0]} rotation={[Math.PI / 2, 0, 0]} />
                <GrassOne scale={0.00526} h={0} position={[-1.6, 5.5, 0]} rotation={[Math.PI / 2, 0.51, 0]} />
                <GrassOne scale={0.00526} h={0} position={[-2.32, 6.8, 0]} rotation={[Math.PI / 2, 0.51, 0]} />
                <GrassOne scale={0.00526} h={0} position={[-2.67, 7.4, 0]} rotation={[Math.PI / 2, 0.51, 0]} />
                <GrassOne scale={0.004} h={0} position={[0.43, 3.5, 0]} rotation={[Math.PI / 2, 0.51, 0]} /> 
                <GrassOne scale={0.0025} h={0} position={[2.46, 1.8, 0]} rotation={[Math.PI / 2, 0.51, 0]} />


                <RoadPath1 rotation={[Math.PI / 1, 0, 1.5]} h={0.05} width={0.14} position={[-2.9, 2.1, 0]} points={[[0, 0], [5, 1]]} />
                <RoadPath1 rotation={[Math.PI / 1, 0, 5.7]} h={0.05} width={0.14} position={[-2.9, 2.1, 0]} points={[[0, 0], [5.8, 1]]} />


           

              </Hexagon> 

              <Hexagon
                position={[-12, 0, 0]}
                height={3}
                imageUrl={CyberkentReklama}
                isActive={activeHex === "reklama" ? true : activeHex === null ? null : false}
                onSelect={() => handleHexagonSelect("reklama")}
              >
                <AmirTemurStatue scale={0.05} h={0} position={[0, 0, 0]} rotation={[Math.PI / 2, 2, 0]} />
                <CarOnRoad radius={2.92} speed={0.4} yOffset={0.05} rotation={0} />
                <Build scale={0.05} h={0} position={[3, -1.5, 0]} />
                <UzbekistanHotel scale={0.03} h={0} position={[-1.7, -3.8, 0]} />
                <BuildOne scale={0.04} h={0} position={[-3, 2.5, 0]} />
                <RoadPath rotation={[Math.PI / 1, 0, 5.2]} h={0.1} width={0.4} position={[-4.9, -1.6, 0]} points={[[0, 0], [1.4, 1], [2.5, 1]]} />
                <RoadPath rotation={[Math.PI / 1, 0, 1.7]} h={0.1} width={0.4} position={[1.95, -2, 0]} points={[[0, 0], [2.7, 0]]} />
                <RoadPath rotation={[Math.PI / 1, 0, 2.3]} h={0.1} width={0.4} position={[5, 1, 0]} points={[[0, 0], [1.2, 1], [2, 1]]} />
                <RoadPath rotation={[Math.PI / 1, 0, -5.2]} h={0.1} width={0.4} position={[-1.5, 4.8, 0]} points={[[0, 0], [1.9, 1], [2, 1]]} />

                <GrassOne scale={0.014} h={0} position={[-7, 15, 0]} rotation={[Math.PI / 2, .02, 0]} />
                <GrassOne scale={0.009} h={0} position={[-4, 8.3, 0]} rotation={[Math.PI / 2, .02, 0]} />
                <GrassOne scale={0.003} h={0} position={[-2.6, 1.2, 0]} rotation={[Math.PI / 2, .02, 0]} />
                <GrassOne scale={0.009} h={0} position={[-4.6, 11.2, 0]} rotation={[Math.PI / 2, .02, 0]} />
                <GrassOne scale={0.003} h={0} position={[-3, 5.1, 0]} rotation={[Math.PI / 2, .02, 0]} />
                <GrassOne scale={0.003} h={0} position={[0, 5.3, 0]} rotation={[Math.PI / 2, .02, 0]} />
                <GrassOne scale={0.009} h={0} position={[-3, 9.7, 0]} rotation={[Math.PI / 2, .02, 0]} />
                <GrassOne scale={0.003} h={0} position={[.4, 4.8, 0]} rotation={[Math.PI / 2, .02, 0]} />
                <GrassOne scale={0.003} h={0} position={[.4, 1.8, 0]} rotation={[Math.PI / 2, .02, 0]} />

                <GrassOne scale={0.009} h={0} position={[-5.8, 9.7, 0]} rotation={[Math.PI / 2, .02, 0]} />
                <GrassOne scale={0.003} h={0} position={[-3.4, 4.8, 0]} rotation={[Math.PI / 2, .02, 0]} />
                <GrassOne scale={0.003} h={0} position={[-3.4, 1.8, 0]} rotation={[Math.PI / 2, .02, 0]} />

                     <Tree scale={1.1} position={[-1, 3.5, 0]} />
                <Tree scale={1.1} position={[-2,  -1, 0]} />
                <Tree scale={1.1} position={[-3, 0, 0]} />
                <Tree scale={1.1} position={[-2, -2, 0]} />
                <Tree scale={1.1} position={[-2.5, -4, 0]} />
                <Tree scale={1.1} position={[-3, -3, 0]} />
                <Tree scale={1.1} position={[-3.5, -2, 0]} />
                <Tree scale={1.1} position={[-4, -1, 0]} />
                <Tree scale={1.1} position={[-4.5, 0.1, 0]} />
                <Tree scale={1.1} position={[-4.6, 1, 0]} />
                <Tree scale={1.1} position={[-3.9, 2, 0]} />
                <Tree scale={1.1} position={[-3.3, 3, 0]} />
                <Tree scale={1.1} position={[-2.6, 4, 0]} />
                <Tree scale={1.1} position={[-1.6, 4.3, 0]} />
                <Tree scale={1.1} position={[-.6, 4.3, 0]} />
                <Tree scale={1.1} position={[.6, 4.3, 0]} />
                <Tree scale={1.1} position={[1.6, 4.3, 0]} />
                <Tree scale={1.1} position={[2.6, 4.3, 0]} />
                <Tree scale={1.1} position={[3.1, 3.2, 0]} />
                <Tree scale={1.1} position={[3.6, 2, 0]} />
                <Tree scale={1.1} position={[4.1, .8, 0]} />
                <Tree scale={1.1} position={[4.8, 0, 0]} />


                <Tree scale={1.1} position={[1, 0, 0]} />
                <Tree scale={1.1} position={[2, 0, 0]} />
                <Tree scale={1.1} position={[1, 1, 0]} />
                <Tree scale={1.1} position={[1, 2, 0]} />
                <Tree scale={1.1} position={[2, 1, 0]} />
                <Tree scale={1.1} position={[-1, 0, 0]} />
                <Tree scale={1.1} position={[-2, 0, 0]} />
                <Tree scale={1.1} position={[-1, -1, 0]} />
                <Tree scale={1.1} position={[-1, -2, 0]} />
                <Tree scale={1.1} position={[-2, -1, 0]} />
                <Tree scale={1.1} position={[0, 1, 0]} />
                <Tree scale={1.1} position={[0, 2, 0]} />
                <Tree scale={1.1} position={[1, -1, 0]} />
                <Tree scale={1.1} position={[1, -2, 0]} />
                <Tree scale={1.1} position={[2, -1, 0]} />
                <Tree scale={1.1} position={[0, -1, 0]} />
                <Tree scale={1.1} position={[0, -2, 0]} />
                <Tree scale={1.1} position={[-1, 1, 0]} />
                <Tree scale={1.1} position={[-1, 2, 0]} />
                <Tree scale={1.1} position={[-2, 1, 0]} />



                <Billboard scale={.5} position={[-1.1, 3.8, 0]} rotation={[Math.PI/2, 6, 0]}/>



              </Hexagon>

              <Hexagon
                position={[-4.15, 4.36, 0]}
                height={3}
                imageUrl={CyberKentBank}
                isActive={activeHex === "bank" ? true : activeHex === null ? null : false}
                onSelect={() => handleHexagonSelect("bank")}
              >
                <Nbu scale={0.027} h={0} position={[-1, 1, 0]} rotation={[Math.PI / 2, -0.7, 0]} />
                <Fantan scale={0.001} h={0.1} position={[0, 0, 0]} />
                <TashkentTower scale={0.007} position={[2.5, -1.2, 0]} />
                <RoadPath rotation={[Math.PI / 1, 0, 6.44]} h={0.1} width={0.4} position={[-3, 4.16, 0]} points={[[0, 0], [5, 1], [8.4, 3.5]]} />
                <RoadPath rotation={[Math.PI / 1, 0, 5.95]} h={0.1} width={0.4} position={[-3.4, -3.46, 0]} points={[[0, 0], [3, 0.5], [6, 2.5]]} />
            
                <Tree scale={1.1} position={[-1.6, 4.3, 0]} />
                <Tree scale={1.1} position={[-.6, 4.3, 0]} />
                <Tree scale={1.1} position={[.6, 4.3, 0]} />
                <Tree scale={1.1} position={[1.9, 4.3, 0]} />
                <Tree scale={1.1} position={[2.6, 4.3, 0]} />
                <Tree scale={1.1} position={[3.1, 3.2, 0]} />
                <Tree scale={1.1} position={[3.6, 2, 0]} />
                <Tree scale={1.1} position={[4.1, .8, 0]} />
                <Tree scale={1.1} position={[4.8, 0, 0]} />

                <Tree scale={1.1} position={[-1, 4, 0]} />
                <Tree scale={1.1} position={[0, 4, 0]} />
                <Tree scale={1.1} position={[1, 4, 0]} />
                <Tree scale={1.1} position={[2.4, 3, 0]} />
                <Tree scale={1.1} position={[2, 3, 0]} />
                <Tree scale={1.1} position={[1.6, 3, 0]} />
                <Tree scale={1.1} position={[1.9, 3.5, 0]} />
                <Tree scale={1.1} position={[2.6, 4.3, 0]} />
                <Tree scale={1.1} position={[3.1, 3.2, 0]} />
                <Tree scale={1.1} position={[3.6, 2, 0]} />
                <Tree scale={1.1} position={[4.1, .8, 0]} />
                <Tree scale={1.1} position={[4.8, 0, 0]} />


                <Tree scale={1.1} position={[-1.6, -4.3, 0]} />
                <Tree scale={1.1} position={[-.6, -4.3, 0]} />
                <Tree scale={1.1} position={[.6, -4.3, 0]} />
                <Tree scale={1.1} position={[1.9, -4.3, 0]} />
                <Tree scale={1.1} position={[2.6, -4.3, 0]} />
                <Tree scale={1.1} position={[3.1, -3.2, 0]} />
                <Tree scale={1.1} position={[3.6, -2, 0]} />
                <Tree scale={1.1} position={[4.1, .8, 0]} />
                <Tree scale={1.1} position={[4.8, 0, 0]} />


                
                <Tree scale={1.1} position={[-2, -.5, 0]} />
                <Tree scale={1.1} position={[-2, 0, 0]} />
                <Tree scale={1.1} position={[-1.5, 0, 0]} />
                <Tree scale={1.1} position={[-1.5, .5, 0]} />
                <Tree scale={1.1} position={[-1.5, -.5, 0]} />
                <Tree scale={1.1} position={[-2, 1.6, 0]} />
                <Tree scale={1.1} position={[-2, 1,4, 0]} />
                <Tree scale={1.1} position={[-1.7, 2.4, 0]} />
                <Tree scale={1.1} position={[-1.4, 2.8, 0]} />
                <Tree scale={1.1} position={[-1.1, 3.2, 0]} />
              </Hexagon>

              <Hexagon
                position={[3.7, -0.3, 0]}
                height={3}
                imageUrl={CyberKentBogi}
                grass={true}
                isActive={activeHex === "bogi" ? true : activeHex === null ? null : false}
                onSelect={() => handleHexagonSelect("bogi")}
              >
                <Ferris scale={.7} position={[1, 3, 0]} h={1.5} rotation={[Math.PI / 2, -0.4, 0]} />
                <Disnay scale={.5} h={1} position={[0, 0, 0]} rotation={[Math.PI / 2, -.1, 0]} />
                <Antracion scale={0.03} h={0} position={[3, 0, 0]} rotation={[Math.PI / 2, -2, 0]} />
                <AntracionOne scale={0.0001} h={0} position={[-1.5, 2.5, 0]} rotation={[Math.PI / 2, 2, 0]} />
                <RoadPath rotation={[Math.PI / 1, 0, 4]} h={0.1} width={0.4} position={[.5, -4.3, 0]} points={[[0, 0], [5, 1], [8.4, 3.5]]} />
                <RoadPath rotation={[Math.PI / 1, 0, 5.9]} h={0.1} width={0.4} position={[-5.3, 1, 0]} points={[[0, 0], [1, 1], [2.7, 3]]} />
                <RoadPath rotation={[Math.PI / 1, 0, 3.1]} h={0.1} width={0.4} position={[-2.3, 3.2, 0]} points={[[0, 0], [0.9, 1]]} />

                <Banner scale={.15} position={[0, -1, 0]} h={.5}  rotation={[Math.PI / 2, 3, 0]} />


                <Tree scale={1.1} position={[-2.5, -4, 0]} />
                <Tree scale={1.1} position={[-3, -3, 0]} />
                <Tree scale={1.1} position={[-3.5, -2, 0]} />
                <Tree scale={1.1} position={[-4, -1, 0]} />
                <Tree scale={1.1} position={[-4.5, 0.1, 0]} />
                <Tree scale={1.1} position={[-4.6, 1, 0]} />
                <Tree scale={1.1} position={[-3.9, 2, 0]} />
                <Tree scale={1.1} position={[-3.3, 3, 0]} />
                <Tree scale={1.1} position={[-2.6, 4, 0]} />
                <Tree scale={1.1} position={[-1.6, 4.3, 0]} />
                <Tree scale={1.1} position={[-.6, 4.3, 0]} />
                <Tree scale={1.1} position={[.6, 4.3, 0]} />
                <Tree scale={1.1} position={[1.9, 4.3, 0]} />
                <Tree scale={1.1} position={[2.6, 4.3, 0]} />
                <Tree scale={1.1} position={[3.1, 3.2, 0]} />
                <Tree scale={1.1} position={[3.6, 2, 0]} />
                <Tree scale={1.1} position={[4.1, .8, 0]} />
                <Tree scale={1.1} position={[4.8, 0, 0]} />
              </Hexagon> */}

              {/* <Hexagon
                position={[3.6, -9.4, 0]}
                height={3}
                imageUrl={CyberKentAiraport}
                isActive={activeHex === "airport" ? true : activeHex === null ? null : false}
                onSelect={() => handleHexagonSelect("airport")}
              >

                <Boeing767 scale={0.03} h={0.2} position={[0, 2.5, 0]} rotation={[Math.PI / 2, -.7, 0]} />
                <Boeing767 scale={0.03} h={0.2} position={[2, 2.5, 0]} rotation={[Math.PI / 2, -.7, 0]} />
                <Boeing767 scale={0.03} h={0.2} position={[-2, 2.5, 0]} rotation={[Math.PI / 2, -.7, 0]} />
                <Airport scale={0.05} h={.1} position={[0, 1, 0]} rotation={[Math.PI / 2, 0, 0]} />
                <AirportTower scale={0.1} h={0} position={[-3, 1.3, 0]} rotation={[Math.PI / 2, 0, 0]} />
                <Trapetsiya rotation={[Math.PI, 0, -6.58]} h={0.05} width={3.1} position={[-3.5, 3.2, 0]} points={[[0, 0], [6.64, 2]]} />

                <RoadWhite rotation={[Math.PI / 1, 0, 2]} h={0.1} width={0.05} position={[0.5, 4.69, 0]} points={[[0, 0], [3.68, 1]]} />

                <RoadWhite rotation={[Math.PI / 1, 0, 2]} h={0.1} width={0.05} position={[2.5, 4.69, 0]} points={[[0, 0], [3.68, 1]]} />
                <RoadWhite rotation={[Math.PI / 1, 0, 2]} h={0.1} width={0.05} position={[-1.5, 4.69, 0]} points={[[0, 0], [3.68, 1]]} />

                <RoadWhite rotation={[Math.PI / 1, 0, 1.7]} h={0.1} width={0.05} position={[3.5, 3.05, 0]} points={[[0, 0], [1.5, 1]]} />

                <Trapetsiya rotation={[Math.PI, 0, 2.885]} h={0.02} width={0.5} position={[4.5, -1.3, 0]} points={[[0, 0], [8.6, 2]]} cutAngle={0.3} />

                <GrassOne scale={0.03} h={0} position={[-0.525, -2.51, 0]} rotation={[Math.PI / 2, 0.04, 0]} />
                <GrassOne scale={0.03} h={0} position={[0.66, -2.5, 0]} rotation={[Math.PI / 2, 0.03, 0]} />

                <Trapetsiya rotation={[Math.PI, 0, 2.78]} h={0.01} width={1.5} position={[3.23, -3.76, 0]} points={[[0, 0], [5.8, 2]]} cutAngle={0.8} />

                <RoadPath rotation={[Math.PI / 1, 0, 1.5]} h={0.02} width={0.3} position={[1.5, -1.6, 0]} points={[[0, 0], [1.5, 0]]} />
                <RoadPath rotation={[Math.PI / 1, 0, 1.5]} h={0.02} width={0.3} position={[-1.5, -1.7, 0]} points={[[0, 0], [1.5, 0]]} />
              </Hexagon> */}

              {/* <Hexagon
                position={[11.5, 4.25, 0]}
                height={3}
                imageUrl={CyberkentIssiqlik}
                isActive={activeHex === "issiqlik1" ? true : activeHex === null ? null : false}
                onSelect={() => handleHexagonSelect("issiqlik1")}
              >
                              <GrassOne scale={0.03} h={0} position={[0.66, -2.5, 0]} rotation={[Math.PI / 2, 0.03, 0]} />

              </Hexagon> */}

              <Hexagon
                position={[11.3, -4.8, 0]}
                height={3}
                imageUrl={CyberkentIssiqlik}
                isActive={activeHex === "issiqlik2" ? true : activeHex === null ? null : false}
                onSelect={() => handleHexagonSelect("issiqlik2")}
              >
                {/* <Aes scale={0.15} h={0.9} position={[-1.3, -1.5, 0]} rotation={[Math.PI / 2, 0, 0]} />
                <Aes scale={0.15} h={0.9} position={[-1.3, 1, 0]} rotation={[Math.PI / 2, 0, 0]} />
                */}

                <HalfCircleRailway radius={3.5} segments={120} position={[0,0,.1]} h={.1} rotation={[-Math.PI / 2, 4.6, 0]} />

                <Railway rotation={[ -Math.PI / 2, 0.3, 0]} h={0.1} width={0.2} position={[-0.3, 3.5, 0]} points={[[0, 0], [4, 2], [4,2]]} />
                <Railway rotation={[ -Math.PI / 2, 0.5, 0]} h={0.1} width={0.2} position={[-0.6, -3.5, 0]} points={[[0, 0], [2, 1], [4, 1]]} />

                  
              </Hexagon>

              <Hexagon
                position={[11.3, -13.9, 0]}
                height={3}
                imageUrl={CyberkentIssiqlik}
                grass={true}
                isActive={activeHex === "oliyMajlis" ? true : activeHex === null ? null : false}
                onSelect={() => handleHexagonSelect("oliyMajlis")}
              >
                 <Building scale={0.007} h={0} position={[-1, 0, 0]} rotation={[Math.PI / 2, 1.6, 0]} />
                 <BuildingTwo scale={0.009} h={0} position={[1.7, 1.5, 0]} rotation={[Math.PI / 2, 0, 0]} />

                 <Trapetsiya rotation={[Math.PI, 0, 2.85]} h={0.01} width={.5} position={[4.1, -2, 0]} points={[[0, 0], [7.7, 2]]} cutAngle={0.3} />
                 <Trapetsiya rotation={[Math.PI, 0, -0.28]} h={0.01} width={.5} position={[-3.7, 3, 0]} points={[[0, 0], [7, 2]]} cutAngle={0.3} />

                     <Tree scale={1.1} position={[2.5, -4, 0]} />
                <Tree scale={1.1} position={[3, -3, 0]} />
                <Tree scale={1.1} position={[3.5, -2, 0]} />
                <Tree scale={1.1} position={[4, -1, 0]} />
                <Tree scale={1.1} position={[-2.5, -4, 0]} />
                <Tree scale={1.1} position={[-3, -3, 0]} />
                <Tree scale={1.1} position={[-3.5, -2, 0]} />
                <Tree scale={1.1} position={[-4, -1, 0]} />
                <Tree scale={1.1} position={[-4.5, 0.1, 0]} />
                <Tree scale={1.1} position={[-4.6, 1, 0]} />
                <Tree scale={1.1} position={[-3.9, 2, 0]} />
                <Tree scale={1.1} position={[-3.3, 3, 0]} />
                <Tree scale={1.1} position={[-2.6, 4, 0]} />
                <Tree scale={1.1} position={[-1.6, 4.3, 0]} />
                <Tree scale={1.1} position={[-.6, 4.3, 0]} />
                <Tree scale={1.1} position={[.6, 4.3, 0]} />
                <Tree scale={1.1} position={[1.9, 4.3, 0]} />
                <Tree scale={1.1} position={[2.6, 4.3, 0]} />
                <Tree scale={1.1} position={[3.1, 3.2, 0]} />
                <Tree scale={1.1} position={[3.6, 2, 0]} />
                <Tree scale={1.1} position={[4.1, .8, 0]} />
                <Tree scale={1.1} position={[4.8, 0, 0]} />

               <Tree scale={1.1} position={[-1.6, -4.3, 0]} />
                <Tree scale={1.1} position={[-.6, -4.3, 0]} />
                <Tree scale={1.1} position={[.6, -4.3, 0]} />
                <Tree scale={1.1} position={[1.9, -4.3, 0]} />
                <Tree scale={1.1} position={[2.6, -4.3, 0]} />


                <Tree scale={1.1} position={[2, -1.8, 0]} />
                <Tree scale={1.1} position={[1, -1.8, 0]} />
                <Tree scale={1.1} position={[0, -1.8, 0]} />
                <Tree scale={1.1} position={[-1, -1.8, 0]} />
                <Tree scale={1.1} position={[-2, -1.8, 0]} />

                <Tree scale={1.1} position={[2, 2.4, 0]} />
                <Tree scale={1.1} position={[1, 2.4, 0]} />
                <Tree scale={1.1} position={[0, 2.4, 0]} />
                <Tree scale={1.1} position={[-1, 2.4, 0]} />
                <Tree scale={1.1} position={[-2, 2.4, 0]} />
              </Hexagon>

              <Hexagon
                position={[19.2, -0.5, 0]}
                height={3}
                imageUrl={CyberkentShamol}
                isActive={activeHex === "shamol" ? true : activeHex === null ? null : false}
                grass={true}
                onSelect={() => handleHexagonSelect("shamol")}
              >
                {/* <Mountain scale={0.02} h={0} position={[-0.3, -3.7, 0]} rotation={[Math.PI / 2, 3.1, 0]} />
                 <WindTurbine  scale={0.015} h={2} position={[0, -2.5, 0]} rotation={[Math.PI / 2, 2, 0]} />
                 <WindTurbine  scale={0.019} h={1.7} position={[-1, -2.2, 0]} rotation={[Math.PI / 2, 2, 0]} />
                 <WindTurbine  scale={0.018} h={1.7} position={[1, -2, 0]} rotation={[Math.PI / 2, 2, 0]} />
                 <WindTurbine  scale={0.02} h={1.5} position={[-2, -1.5, 0]} rotation={[Math.PI / 2, 2, 0]} />
                 <WindTurbine  scale={0.021} h={1.5} position={[1.5, -0.6, 0]} rotation={[Math.PI / 2, 2, 0]} />
                 <WindTurbine  scale={0.021} h={1.5} position={[1, 1.5, 0]} rotation={[Math.PI / 2, 2, 0]} />
                 <WindTurbine  scale={0.021} h={1.5} position={[0, 3, 0]} rotation={[Math.PI / 2, 2, 0]} />
                 <WindTurbine  scale={0.019} h={1.5} position={[1.4, -2, 0]} rotation={[Math.PI / 2, 2, 0]} />
                 <WindTurbine  scale={0.015} h={1} position={[2, 2, 0]} rotation={[Math.PI / 2, 2, 0]} /> */}


                  <Railway rotation={[ -Math.PI / 2, 4.66, 0]} h={0.1} width={0.2} position={[2.2, -3.2, 0]} points={[[0, 0], [4, 1], [3.5, 6]]} />

              </Hexagon>

              <Hexagon
                position={[19.1, -9.5, 0]}
                height={3}
                imageUrl={CyberkentPoezd}
                grass={true}
                isActive={activeHex === "poezd" ? true : activeHex === null ? null : false}
                onSelect={() => handleHexagonSelect("poezd")}
              >
                {/* <Mountain scale={0.02} h={0} position={[0.3, 3.6, 0]} rotation={[Math.PI / 2, 0, 0]} />
                <Juniper scale={0.3} h={0} position={[-1, -2.5, 0]} rotation={[Math.PI / 2, 3.1, 0]} />
                <Juniper scale={0.2} h={0} position={[-2, -1.5, 0]} rotation={[Math.PI / 2, 3.1, 0]} />
                <Juniper scale={0.1} h={0} position={[-1.5, -3.5, 0]} rotation={[Math.PI / 2, 3.1, 0]} />
                <Juniper scale={0.4} h={0} position={[1, -2.2, 0]} rotation={[Math.PI / 2, 3.1, 0]} />
                <Juniper scale={0.3} h={0} position={[2, -1.5, 0]} rotation={[Math.PI / 2, 3.1, 0]} />
                <Juniper scale={0.4} h={0} position={[1.5, -3.5, 0]} rotation={[Math.PI / 2, 3.1, 0]} />
                <Juniper scale={0.1} h={0} position={[1, 1.5, 0]} rotation={[Math.PI / 2, 3.1, 0]} />
                <Juniper scale={0.2} h={0} position={[0, 3, 0]} rotation={[Math.PI / 2, 3.1, 0]} />
                <Juniper scale={0.4} h={0} position={[2.3, 2.5, 0]} rotation={[Math.PI / 2, 3.1, 0]} />
                <Juniper scale={0.3} h={0.8} position={[1.5, 3.5, 0]} rotation={[Math.PI / 2, 3.1, 0]} />
                <Juniper scale={0.2} h={0.3} position={[-1, 1.5, 0]} rotation={[Math.PI / 2, 3.1, 0]} />
                <Juniper scale={0.2} h={0} position={[0, 0, 0]} rotation={[Math.PI / 2, 3.1, 0]} />
                <Juniper scale={0.4} h={0} position={[-2.3, 1, 0]} rotation={[Math.PI / 2, 3.1, 0]} />
                 */}

                <Railway rotation={[ -Math.PI / 2, 0.7, 0]} h={0.1} width={0.2} position={[-4.4, 0, 0]} points={[[0, 0], [4, 1], [3.5, 6]]} />
                <Train position={[-1.4, -1.95, 0]} h={0.1} scale={0.002} rotation={[ Math.PI / 2, 5.7, 0]} />
              </Hexagon>
             
            </group>
          </RotatingGroup>

          <OrbitControls
            enableZoom={true}
            enableRotate={true}
            enablePan={true}
            maxPolarAngle={Math.PI}
            minPolarAngle={0}
          />
        </Canvas>
      </div>
    </div>
  );
};

export default Home;
