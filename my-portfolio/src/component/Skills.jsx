import { FaReact, FaNodeJs, FaGithub, FaGit, FaBootstrap} from "react-icons/fa";
import { SiMongodb, SiMongoose, SiVercel, SiExpress, SiTestin, SiMonogame,} from "react-icons/si";
import { VscCode } from "react-icons/vsc";
import { CgPerformance } from "react-icons/cg";
import { BiAccessibility } from "react-icons/bi";

function Skills() {
    return (
        <div id="skills" className="container py-5">
            <div className="my-5">
                <h2 className="display-4 fw-bold">Tech Stack</h2>
                <p className="fs-5 text-muted">Technologies and tools I work with</p>
                <div className="bg-success mb-5" style={{height: "4px", width: "80px"}}></div>
                <div className="row g-4">
                    <div className="col-6 col-md-3">
                        <div className="d-flex align-items-center mb-4">
                            <span className="fs-5 d-flex align-items-center gap-2"><FaReact/>React</span>
                        </div>
                    </div>
                    <div className="col-6 col-md-3">
                        <div className="d-flex align-items-center mb-4">
                            <span className="fs-5 d-flex align-items-center gap-2"><FaNodeJs/>Node.js</span>
                        </div>
                    </div>
                    <div className="col-6 col-md-3">
                        <div className="d-flex align-items-center mb-4">
                            <span className="fs-5 d-flex align-items-center gap-2"><SiMongodb/>MongoDB</span>
                        </div>
                    </div>
                    <div className="col-6 col-md-3">
                        <div className="d-flex align-items-center mb-4">
                            <span className="fs-5 d-flex align-items-center gap-2"><SiExpress/>Express</span>
                        </div>
                    </div>
                    <div className="col-6 col-md-3">
                        <div className="d-flex align-items-center mb-4">
                            <span className="fs-5 d-flex align-items-center gap-2"><SiMongoose/>Mongoose</span>
                        </div>
                    </div>
                    <div className="col-6 col-md-3">
                        <div className="d-flex align-items-center mb-4">
                            <span className="fs-5 d-flex align-items-center gap-2"><FaBootstrap/>Bootstrap</span>
                        </div>
                    </div>
                    <div className="col-6 col-md-3">
                        <div className="d-flex align-items-center mb-4">
                            <span className="fs-5 d-flex align-items-center gap-2"><SiVercel/>Vercel</span>
                        </div>
                    </div>
                    <div className="col-6 col-md-3">
                        <div className="d-flex align-items-center mb-4">
                            <span className="fs-5 d-flex align-items-center gap-2"><VscCode/>Vs Code</span>
                        </div>
                    </div>
                    <div className="col-6 col-md-3">
                        <div className="d-flex align-items-center mb-4">
                            <span className="fs-5 d-flex align-items-center gap-2"><SiMonogame/>CSS</span>
                        </div>
                    </div>
                    <div className="col-6 col-md-3">
                        <div className="d-flex align-items-center mb-4">
                            <span className="fs-5 d-flex align-items-center gap-2"><FaGit/>Git</span>
                        </div>
                    </div>
                    <div className="col-6 col-md-3">
                        <div className="d-flex align-items-center mb-4">
                            <span className="fs-5 d-flex align-items-center gap-2"><FaGithub/>GitHub</span>
                        </div>
                    </div>
                    <div className="col-6 col-md-3">
                        <div className="d-flex align-items-center mb-4">
                            <span className="fs-5 d-flex align-items-center gap-2"><VscCode/>DevTools</span>
                        </div>
                    </div>
                    <div className="col-6 col-md-3">
                        <div className="d-flex align-items-center mb-4">
                            <span className="fs-5 d-flex align-items-center gap-2"><SiTestin/>Testing</span>
                        </div>
                    </div>
                    <div className="col-6 col-md-3">
                        <div className="d-flex align-items-center mb-4">
                            <span className="fs-5 d-flex align-items-center gap-2"><BiAccessibility/>Accessibility</span>
                        </div>
                    </div>
                    <div className="col-6 col-md-3">
                        <div className="d-flex align-items-center mb-4">
                            <span className="fs-5 d-flex align-items-center gap-2"><CgPerformance/>Performance</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Skills