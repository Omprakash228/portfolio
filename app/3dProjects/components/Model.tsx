import { useGLTF } from '@react-three/drei'; 

export default function Model({project}: any) {
    const model : any = useGLTF(project.model);
    model.scene.traverse(function (node: any) {
        node.castShadow = true;
        node.receiveShadow = true;
    })

    return (
        <primitive object={model.scene} scale={parseFloat(project.scale)}/>
    )
}