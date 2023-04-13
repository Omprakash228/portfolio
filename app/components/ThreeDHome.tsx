import Link from 'next/link';
import './Home.css';

export default function ThreeDHome() {
    return (
        <div id="three-container">
            <div className="home-card">
                <div className="card-title">3D PROJECTS</div>
                <div className="card-content">
                        <p>Welcome to my 3D projects page, where I showcase my passion for 3D modeling using Blender. I have created over 15+ unique 3D models, ranging from photorealistic architectural visualizations to stylized character designs. With each project, I strive to push my skills and experiment with new techniques, resulting in an ever-evolving portfolio of work.</p>
                </div>
                <Link className="route-link" href="/3dProjects">Take a Look</Link>
            </div>
            <div className="image-container">
                    <div className="three-image"></div>
            </div>
        </div>
    );
}