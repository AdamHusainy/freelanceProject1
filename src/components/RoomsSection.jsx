function RoomsSection() {
  return (
    <section className="rooms">
      <div className="section-head">
        <h2>Hostel rooms</h2>
        <button className="btn-light">View all rooms</button>
      </div>

      <div className="room-grid">
        <div className="room-card">
          <img src="/assets/image2.png" alt="Bed in 6-Bed Room with Shared Bathroom" />
          <span className="price">-/₹18000</span>
          <h3>Bed in 6-Bed Room with Shared Bathroom</h3>
          <a href="#">See availability →</a>
        </div>

        <div className="room-card">
          <img src="/assets/image3.png" alt="Double Room with Private Bathroom" />
          <span className="price">-/₹20000</span>
          <h3>Double Room with Private Bathroom</h3>
          <a href="#">See availability →</a>
        </div>

        <div className="room-card">
          <img src="/assets/image4.png" alt="Double Room with Private Bathroom" />
          <span className="price">-/₹25000</span>
          <h3>Double Room with Private Bathroom</h3>
          <a href="#">See availability →</a>
        </div>
      </div>
    </section>
  );
}

export default RoomsSection;


