import { OrbitControls, Environment, useGLTF } from "@react-three/drei";
import { Canvas, useThree } from '@react-three/fiber'
import * as THREE from 'three';

export default function Modal({filePath}) {
    const model = useGLTF(filePath);
    model.scene.traverse(function (node: any) {
        node.castShadow = true;
        node.receiveShadow = true;
    })

    console.log(model);

    return (
        <div className="modal">
            <Canvas shadows style={{background: 'orange'}} gl= {{toneMapping: THREE.ReinhardToneMapping}} camera={{
                fov: 45,
                near: 0.1,
                far: 200,
                position: [-4, 3, 6]
            }}>

                <Environment files="./Sky.hdr" background />
                <OrbitControls makeDefault />

                <pointLight castShadow position={[-2, 2, 3]} intensity={0.6} color="#FAC9C3" shadow-normalBias={0.04} />
                <pointLight castShadow position={[2, 2, 3]} intensity={0.6} color="#73D2DE" shadow-normalBias={0.04} />
                {/* <ambientLight intensity={0.8} /> */}

                <primitive object={model.scene} scale={3}/>
            </Canvas>
        </div>
    );
}