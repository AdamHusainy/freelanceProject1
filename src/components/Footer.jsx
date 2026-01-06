function Footer() {
  return (
    <footer className="footer">
      <div>
        <h3>TwinGate</h3>
        <p>Ut tellus elementum sagittis vitae et leo duis ut.</p>
      </div>

      <div>
        <h4>Quick links</h4>
        <a href="#">Home</a>
        <a href="#">About</a>
        <a href="#">Rooms</a>
        <a href="#">News</a>
      </div>

      <div>
        <h4>Contact Us</h4>
        <p>
          Velocity, beside TechNext Women PG, opp. Prestige, Kariyammana
          Agrahara, Bellandur, Bengaluru, Karnataka 560037
          <br />
          AZ 90995
        </p>
        <p>(329) 580-7077</p>
      </div>

      <div className="follow">
        <h4>Follow Us</h4>
        <p>Facebook · Instagram · Twitter</p>
        <div className="foot-icons">
          <i className="fa-brands fa-facebook" />
          <i className="fa-brands fa-instagram" />
          <i className="fa-brands fa-twitter" />
        </div>
      </div>
    </footer>
  );
}

export default Footer;


