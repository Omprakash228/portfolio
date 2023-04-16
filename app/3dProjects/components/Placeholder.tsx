import { Center, Text3D } from '@react-three/drei';
import * as THREE from 'three';

const material = new THREE.MeshMatcapMaterial()

export default function Placeholder() {
    return <>
        <Center>
            <Text3D material={material} font="./helvetiker_regular.typeface.json" scale={0.2}>
                Loading...
            </Text3D>
        </Center>
    </>
}