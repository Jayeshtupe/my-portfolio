import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

function Connect() {
    const contacts = [
        {
            title: "Email",
            value: "jayeshtupe7@gmail.com",
            link: "https://mail.google.com/mail/?view=cm&fs=1&to=jayeshtupe7@gmail.com",
            icon: <FaEnvelope size={24} className="text-success" />
        },
        {
            title: "GitHub",
            value: "JayeshTupe",
            link: "https://github.com/JayeshTupe",
            icon: <FaGithub size={24} className="text-dark" />
        },
        {
            title: "LinkedIn",
            value: "Jayesh Tupe",
            link: "https://linkedin.com/in/jayesh-tupe",
            icon: <FaLinkedin size={24} className="text-primary" />
        },
        {
            title: "Twitter",
            value: "@jayeshtupe04",
            link: "https://x.com/jayeshtupe04",
            icon: <FaXTwitter size={24} className="text-dark" />
        }
    ];

    return (
        <div id="connect" className="container">
            <div className="mb-5">
                <h2 className="display-4 fw-bold">Connect</h2>
                <p className="text-muted fs-5">Let's collaborate on something amazing together</p>
                <div className="bg-success mb-4" style={{ height: "4px", width: "80px" }}></div>
                <div className="row g-4">
                    {contacts.map((contact, index) => (
                        <div className="col-md-6" key={index}>
                            <div className="card h-100 border-0 shadow-sm project-card p-3">
                                <div className="card-body d-flex align-items-center gap-3">
                                    {contact.icon}
                                    <div>
                                        <h3 className="fs-4 mb-1">{contact.title}</h3>
                                        <a href={contact.link} target="_blank" className="text-muted text-decoration-none">
                                            {contact.value}
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default Connect;
