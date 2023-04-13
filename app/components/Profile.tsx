import './Home.css';

export default function Profile() {
    return (
        <div id="profile-container">
            <div className="home-card">
                <div className="card-title">OMPRAKASH NARAYANAN</div>
                <div className="card-content">
                    <p>I'm a Computer Science graduate student in Purdue University, Fort Wayne, with a passion for web development. With over 4 years of experience under my belt, I've had the opportunity to work with a variety of technologies, including AngularJS, React.js, .NET Core, and PostgreSQL. In my free time, I love to experiment with new tools and frameworks, and I've built hobby projects using p5.js, three.js, firebase, python, Blender, and WebGL.</p>

                    <p>If you're looking for a skilled web developer with a passion for innovation, please feel free to contact me if you have any opportunities for me or would like to discuss a project. I'd love to hear from you!</p>
                </div>
                <div className="contact-icons">
                    <div className="icon-wrapper">
                        <a href="https://www.linkedin.com/in/omprakash-narayanan-lakshmanan-926ab01aa" target="_blank" rel="noopener noreferrer" className="contact-icon">
                            <div className="icon-logo icon-linkedin"></div>
                        </a>
                        <a href="https://github.com/Omprakash228" target="_blank" rel="noopener noreferrer" className="contact-icon">
                            <div className="icon-logo icon-github"></div>
                        </a>
                        <div className="text-img-container contact-icon"> 
                            <div className="icon-logo icon-download"></div>
                            <a download href="./Resume-OmprakashNarayanan.pdf" className="text">Resume</a>
                        </div>
                        <div className="text-img-container contact-icon">
                            <div className="icon-logo icon-mail"></div>
                            <div className="text">&nbsp;omprakashnarayanan302@gmail.com</div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="image-container">
                <div className="profile-image"></div>
            </div>
        </div>
        );
}