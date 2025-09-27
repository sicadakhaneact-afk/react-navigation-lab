import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';

function About() {
  return (
    <div className="text-center">
      <h2>About Page</h2>
    </div>
  );
}

function Contact() {
  return (
    <div className="text-center">
      <h2>Contact Page</h2>
      <p className="lead">Contact us at <a href="mailto:info@example.com">KhaneSicada_act@plmun.edu.ph</a></p>
    </div>
  );
}

function Services() {
  return (
    <div className="text-center">
      <h2>Services Page</h2>
    </div>
  );
}

function Home() {
  return (
    <div className="text-center">
      <h2>Welcome to the Home Page</h2>
      <p><a className="btn btn-warning" href="https://react.dev" target="_blank" rel="noreferrer">Go to React Docs</a></p>
      <p>
        <a className="btn btn-info" download href="/files/guide.pdf" target="_blank">Download Guide (PDF)</a>
        <a className="btn btn-info ms-2" download href="/files/manual.docx" target="_blank">Manual Guide (DOCX)</a>
      </p>
      <p>
      <a className="btn btn-primary" href="#section1">Jump to Section 1</a>
      <a className="btn btn-primary ms-2" href="#section2">Jump to Section 2</a>
      </p>
      <div style={{ marginTop: "350px" }} id="section1">
        <h3>Section 1</h3>
        <p>This is a specific point in the page.</p>
      </div>
      <div style={{ marginTop: "350px" }} id="section2">
        <h3>Section 2</h3>
        <p>This is a specific point in the page.</p>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container-fluid">
          <Link className="navbar-brand" to="/">My React Lab</Link>
          <div className="collapse navbar-collapse">
            <ul className="navbar-nav me-auto">
              <li className="nav-item">
                <Link className="nav-link" to="/">Home</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/about">About</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/contact">Contact</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/services">Services</Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/services" element={<Services />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
