import Link from 'next/link';
import './Home.css';

export default function DevHome() {
    const description = "My software projects page showcases my diverse skill set in Web Development, Computer Vision, and Machine Learning. I've built full-stack web applications using Node.js, React, and Angular, created fun and interactive JavaScript games, and taken on front-end challenges using HTML, CSS, and vanilla JavaScript. And, Python as my primary language, I've built predictive models, completed computer vision tasks using frameworks like TensorFlow, Keras, and OpenCV. Take a look at my projects and feel free to contact me with any questions or feedback!";

    return (
        <div id="dev-container">
            <div className="home-card">
                <div className="card-title">SOFTWARE PROJECTS</div>
                <div className="card-content">
                        <p>{description}</p>
                </div>
                <Link className="route-link" href="/devProjects">Take a Look</Link>
            </div>
            <div className="image-container">
                    <div className="dev-image"></div>
            </div>
        </div>
    );
}