function Header() {
    return (
  <nav className="navbar navbar-expand-lg bg-body-tertiary">
  <div className="container">
    <a className="navbar-brand fw-bold" href="#">
      <span className="text-success">&lt;</span>
      <span className="text-success me-2">&gt;</span>
      <span className="fw-bold">Jayesh Tupe</span>
    </a>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarNav">
      <ul className="navbar-nav">
        <li className="nav-item">
          <a className="nav-link active" aria-current="page" href="#home">Home</a>
        </li>
        <li className="nav-item">
          <a className="nav-link" href="#projects">Projects</a>
        </li>
        <li className="nav-item">
          <a className="nav-link" href="#skills">SKills</a>
        </li>
        <li className="nav-item">
          <a className="nav-link" href="#blogs">Blogs</a>
        </li>
        <li className="nav-item">
          <a className="nav-link" href="#connect">Connect</a>
        </li>
      </ul>
    </div>
  </div>
</nav>
      
    )
}
export default Header