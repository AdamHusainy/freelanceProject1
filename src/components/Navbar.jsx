function Navbar() {
  return (
    <header className="navbar">
      <div className="logo">Hosteller</div>
      <nav>
        <a href="#" className="active">
          Home
        </a>
        <a href="#">About</a>
        <a href="#">Rooms</a>
        <a href="#">News</a>
        <a href="#">Pages</a>
        <button className="btn-light">Contacts</button>
      </nav>
    </header>
  );
}

export default Navbar;


