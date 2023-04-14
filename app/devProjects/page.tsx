'use client'
import { Inter } from 'next/font/google';
import Link from 'next/link';

import data from '../assets/data/dev.json';
import '../images.css';
import './dev.css';

const inter = Inter({ weight: ['400', '600', '900'], subsets: ['latin'] })

export default function Dev() {
    const projects = data.projects;

    return (
        <div className={`${inter.className} projects-container`}>
            <div className="header">
                <div className="projects-bg img-dev-bg"></div>
                <Link className="icon-logo icon-home home" href="/"></Link>
                <div className="page-title">SOFTWARE PROJECTS</div>
            </div>
            <div className="wrapper">
                {
                    projects.map((project, id) => <div key={id}>
                        <div className="category">
                            <hr className="line"></hr>
                            <div className="category-title">{project.category}</div>
                            <hr className="line"></hr>
                        </div>
                        <div className="list-wrapper">
                            {project.list.map((p: any, pid) => <div key={pid} className="tile">
                                <div className={`thumbnail thumbnail-${p.thumbnail}`}></div>
                                <div className="tile-contents">
                                    <div className="title">{p.title}</div>
                                    <div className="description">{p.description}</div>
                                    <div className="links">
                                        <a href={p.github} target="_blank" rel="noopener noreferrer">
                                            <div className="icon-logo icon-github"></div>
                                            <div className="link-text">Code</div>
                                        </a>
                                        {
                                            p.demo ? <>
                                                <div className="separator"></div>
                                                <a href={p.demo} target="_blank" rel="noopener noreferrer">
                                                    <div className="link-text">Demo</div>
                                                </a>
                                            </>
                                             : null
                                        }
                                        {
                                            p.library ? <>
                                                <div className="separator"></div>
                                                <a href={p.library} target="_blank" rel="noopener noreferrer">
                                                    <div className="link-text">Library</div>
                                                </a>
                                            </>
                                             : null
                                        }
                                    </div>  
                                </div>
                            </div>)}
                        </div>
                    </div>)
                }
            </div>
        </div>
    );
}