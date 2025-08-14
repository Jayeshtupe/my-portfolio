// import { Link } from "react-router-dom"
function Home() {
    return (
        <div id="home" className="container py-5">
            <div>
                <h1 className="display-2 fw-bold mb-2">Jayesh Tupe</h1>
                <p className="text-muted fs-3 mb-3">full stack dev</p>
                <div className="bg-success mb-4" style={{height: "4px", width: "80px"}}></div>
                <div className="mb-4">
                    <p className="lead mb-2">
                        Passionate full-stack developer crafting intuitive digital experience with modern technologies.
                    </p>
                    <p className="lead mb-2">Specializing in React, Node.js, and MongoDB to build scalable and user-centered applications.</p>
                </div>
                <div className="d-flex gap-3">
                    <a href="" className="btn btn-success px-4 py-2"> Contact Me</a>
                    <a href="" className="btn btn-outline-secondary px-4 py-2">Resume</a>
                </div>
                

            </div>
        </div>
    )
}

export default Home