'use client'
import { useState } from 'react';
import { Inter } from 'next/font/google';
import Link from 'next/link';
import data from '../assets/data/three.json';
import '../images.css';
import './three.css';
import Modal from './components/Modal';

const inter = Inter({ weight: ['400', '600', '900'], subsets: ['latin'] })

export default function Dev() {
    const projects = data.projects;
    const [ model, setModel ] = useState('');
    const [ modalVisibility, setModalVisibility ] = useState(false);

    const showModal = (project: any) => {
        setModalVisibility(true);
        setModel(project.model);
    }

    const hideModal = () => {
        setModalVisibility(false);
        setModel("");
    }

    return (
        <div className={`${inter.className} projects-container`}>
            {
                modalVisibility ? 
                <div className="modal-container">
                    <div className="close-icon icon-logo icon-close" onClick={() => hideModal()}></div>
                    <Modal filePath={model} />
                </div>  
                : null
            }
            <div className="header">
                <div className="projects-bg img-dev-bg"></div>
                <Link className="icon-logo icon-home home" href="/"></Link>
                <div className="page-title">3D PROJECTS</div>
            </div>
            <div className="grid-wrapper">
                {projects.map((project, id) => 
                    <div key={id} className="p-tile" onClick={() => showModal(project)}>
                        <div className={`t-wrapper thumbnail-${project.thumbnail}`}></div>
                        <div className="p-title">{project.title}</div>
                    </div>
                )}
            </div>
        </div>
    );
}