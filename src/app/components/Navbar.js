export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="container">
        <div className="logo">My Portfolio</div>
        <ul className="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
         
        </ul>
      </div>
    </nav>
  );
}