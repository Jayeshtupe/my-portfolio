function Projects() {
    return (
        <div id="projects" className="container py-5">
            <div className="my-5">
                <h2 className="display-4 fw-bold">Projects</h2>
                <p className="text-muted fs-5">
                    Building solutions that solve real-world problems
                </p>
                <div className="bg-success rounded" style={{ height: "4px", width: "80px" }}></div>
            </div>

            <div className="row g-4">
                <div className="col-md-4">
                    <div className="card h-100 shadow-lg border-0 bg-body text-body">
                        <img src="/anvayacrm.png" alt="AnvayaCRM" className="card-img-top"/>
                        <div className="card-body d-flex flex-column">
                            <h4 className="card-title fw-bold text-body-emphasis">Anvaya CRM</h4>
                            <p className="card-text text-body-secondary">
                                A full-stack CRM application to manage sales leads, agents, and reports.
                                Enables businesses to track leads, assign agents, monitor progress, and visualize metrics.
                            </p>
                            <div className="mb-3">
                                <span className="badge bg-dark me-2">React</span>
                                <span className="badge bg-dark me-2">Node.js</span>
                                <span className="badge bg-dark me-2">Express.js</span>
                                <span className="badge bg-dark">MongoDB</span>
                            </div>
                            <div className="mt-auto d-flex gap-2">
                                <a href="https://anvaya-crm-frontend-pi.vercel.app/" target="_blank" className="btn btn-outline-success btn-sm">Demo</a>
                                <a href="https://github.com/Jayeshtupe/Anvaya-CRM" target="_blank" className="btn btn-outline-dark btn-sm">Code</a>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="card h-100 shadow-lg border-0 bg-body text-body">
                        <img src="/trendwear.png" alt="TrendWear" className="card-img-top"/>
                        <div className="card-body d-flex flex-column">
                            <h4 className="card-title fw-bold text-body-emphasis">TrendWear</h4>
                            <p className="card-text text-body-secondary">
                                A modern e-commerce platform with realtime inventory, secure payments, and recommendations.
                            </p>
                            <div className="mb-3">
                                <span className="badge bg-dark me-2">React</span>
                                <span className="badge bg-dark me-2">Node.js</span>
                                <span className="badge bg-dark me-2">Express.js</span>
                                <span className="badge bg-dark">MongoDB</span>
                            </div>
                            <div className="mt-auto d-flex gap-2">
                                <a href="https://trendwear-frontend.vercel.app/" target="_blank" className="btn btn-outline-success btn-sm">Demo</a>
                                <a href="https://github.com/Jayeshtupe/TrendWear-Ecommerce" target="_blank" className="btn btn-outline-dark btn-sm">Code</a>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="card h-100 shadow-lg border-0 bg-body text-body">
                        <img src="/meetup.png" alt="Meetup" className="card-img-top"/>
                        <div className="card-body d-flex flex-column">
                            <h4 className="card-title fw-bold text-body-emphasis">Meetup</h4>
                            <p className="card-text text-body-secondary">
                                A full-stack web app to create, discover, and manage meetups with real-time updates.
                            </p>
                            <div className="mb-3">
                                <span className="badge bg-dark me-2">React</span>
                                <span className="badge bg-dark me-2">Node.js</span>
                                <span className="badge bg-dark me-2">Express.js</span>
                                <span className="badge bg-dark">MongoDB</span>
                            </div>
                            <div className="mt-auto d-flex gap-2">
                                <a href="https://meetup-app-frontend-puce.vercel.app/" target="_blank" className="btn btn-outline-success btn-sm">Demo</a>
                                <a href="https://github.com/Jayeshtupe/Meetup-app-Frontend" target="_blank" className="btn btn-outline-dark btn-sm">Code</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Projects
