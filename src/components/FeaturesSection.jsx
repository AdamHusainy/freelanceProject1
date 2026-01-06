function FeaturesSection() {
  return (
    <section className="features">
      <div className="features-text">
        <div className="texts">
          <h2>We have everything you need</h2>
          <p>Posuere morbi leo urna molestie at elementum eu facilisis sed.</p>
        </div>
        <div className="icons">
          <div>
            <i className="fa-solid fa-wifi" /> Free Wi-Fi
            <br />
            <i className="fa-solid fa-location-crosshairs" /> Central Location
            <br />
            <i className="fa-solid fa-tv" /> TV in Common Room
            <br />
            <i className="fa-solid fa-car" /> Free Parking
          </div>
        </div>
        <button className="btn-primary">Book now</button>
      </div>

      <div className="features-img">
        <img src="/assets/image5.png" alt="Features" />
      </div>
    </section>
  );
}

export default FeaturesSection;


