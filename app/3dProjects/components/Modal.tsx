'use client'
import { OrbitControls, Environment } from "@react-three/drei";
import { Canvas, useThree } from '@react-three/fiber';
import { Suspense } from 'react';
import * as THREE from 'three';
import Placeholder from "./Placeholder";
import Model from './Model';

export default function Modal({project}: any) {
    return (
        <div className="modal">
            <Canvas shadows={{enabled: true, type: THREE.PCFShadowMap}} gl={{toneMapping: THREE.ACESFilmicToneMapping}} camera={{
                fov: 45,
                near: 0.1,
                far: 200,
                position: [-2, 1, 7]
            }}>

                <Environment files={project.hdr} background blur={0.3} />
                <OrbitControls makeDefault />

                <pointLight castShadow position={[-3, 2, 3]} intensity={1} color="#E4E9B2" shadow-normalBias={0.04} shadow-mapSize-height={1024} shadow-mapSize-width={1024} shadow-radius={10} />
                <pointLight castShadow position={[3, 2, -3]} intensity={1} color="#4BB3FD" shadow-normalBias={0.04} shadow-mapSize-height={1024} shadow-mapSize-width={1024} shadow-radius={10} />
                <ambientLight intensity={0.3} />

                <Suspense fallback={<Placeholder/>}>
                    <Model project={project}/>
                </Suspense>
                
            </Canvas>
        </div>
    );
}