
function Projects() {
    return (
            <div id="projects" className="container py-5">
                <div className="mb-5">
                    <h2 className="display-4 fw-bold">Projects</h2>
                    <p className="text-muted fs-5">Building solutions that solve real-world problems</p>
                    <div className="bg-success" style={{height: "4px", width: "80px"}}></div>
                </div>
                <div className="row">
                    <div className="col-md-4">
                        <div className="card h-100 border-0 shadow-sm project-card mb-3">
                            <div className="position-relative">
                                <img src="/anvayacrm.png" alt="TrendWear" className="img-fluid"/>
                                <div className="card-body p-4">
                                    <h4 className="card-title fw-bold">
                                        Anvaya CRM
                                    </h4>
                                    <p className="card-text text-muted">
                                        A full-stack CRM application to manage sales leads, sales agents and report
                                        This system enables businesses to track leads, assign agents, monitor progress, and visualize performance metrics through charts and reports
                                    </p>
                                    <div className="mb-4">
                                        <span className="badge text-light bg-dark me-2">
                                            React
                                        </span>
                                        <span className="badge text-light bg-dark me-2">
                                            Node.js
                                        </span>
                                        <span className="badge text-light bg-dark me-2">
                                            Express.js
                                        </span>
                                        <span className="badge text-light bg-dark me-2">
                                            MongoDB
                                        </span>
                                    </div>
                                    <div className="d-flex gap-2">
                                        <a href="#" className="btn btn-outline-dark"> Demo</a>
                                         <a href="#" className="btn btn-outline-dark">Code</a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="card h-100 border-0 shadow-sm project-card mb-3">
                            <div className="position-relative">
                                <img src="/meetup.png" alt="TrendWear" className="img-fluid"/>
                                <div className="card-body p-4">
                                    <h4 className="card-title fw-bold">
                                        Meetup
                                    </h4>
                                    <p className="card-text text-muted">
                                        Meetup App – A full-stack web application to create, discover, and manage meetups with location-based search, event details, and real-time registration updates.
                                    </p>
                                    <div className="mb-4">
                                        <span className="badge text-light bg-dark me-2">
                                            React
                                        </span>
                                        <span className="badge text-light bg-dark me-2">
                                            Node.js
                                        </span>
                                        <span className="badge text-light bg-dark me-2">
                                            Express.js
                                        </span>
                                        <span className="badge text-light bg-dark me-2">
                                            MongoDB
                                        </span>
                                    </div>
                                    <div className="d-flex gap-2">
                                        <a href="#" className="btn btn-outline-dark">Demo</a>
                                         <a href="#" className="btn btn-outline-dark">Code</a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="card h-100 border-0 shadow-sm project-card mb-3">
                            <div className="position-relative">
                                <img src="/trendwear.png" alt="TrendWear" className="img-fluid"/>
                                <div className="card-body p-4">
                                    <h4 className="card-title fw-bold">
                                        TrendWear
                                    </h4>
                                    <p className="card-text text-muted">
                                        A Modern e-commerce platform with realtime inventory management, secure payment processing and personalized recommendations.
                                    </p>
                                    <div className="mb-4">
                                        <span className="badge text-light bg-dark me-2">
                                            React
                                        </span>
                                        <span className="badge text-light bg-dark me-2">
                                            Node.js
                                        </span>
                                        <span className="badge text-light bg-dark me-2">
                                            Express.js
                                        </span>
                                        <span className="badge text-light bg-dark me-2">
                                            MongoDB
                                        </span>
                                    </div>
                                    <div className="d-flex gap-2">
                                        <a href="#" className="btn btn-outline-dark">Demo</a>
                                         <a href="#" className="btn btn-outline-dark">Code</a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
    )
}

export default Projects