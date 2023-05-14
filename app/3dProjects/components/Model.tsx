import { useGLTF } from '@react-three/drei'; 
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function Model({project}: any) {
    const model : any = useGLTF(project.model);
    model.scene.traverse(function (node: any) {
        node.castShadow = true;
        node.receiveShadow = true;
    })

    let mixer = new THREE.AnimationMixer(model.scene);
    model.animations.forEach((clip: any) => {
        const action = mixer.clipAction(clip);
        action.play();
    });

    useFrame((state, delta) => {
        mixer.update(delta);
    })

    return (
        <primitive object={model.scene} scale={parseFloat(project.scale)}/>
    )
}