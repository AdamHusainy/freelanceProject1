function GallerySection() {
  return (
    <section className="gallery">
      <div className="section-head">
        <h2>Photos of our Sitting area</h2>
        <button className="btn-light">View all photos</button>
      </div>

      <div className="gallery-grid">
        <img src="/assets/image10.png" alt="Sitting area photo 1" />
        <img src="/assets/image8.png" alt="Sitting area photo 2" />
        <img src="/assets/image11.png" alt="Sitting area photo 3" />
      </div>
    </section>
  );
}

export default GallerySection;


