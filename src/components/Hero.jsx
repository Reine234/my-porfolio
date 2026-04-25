function Hero() {
  return (
    <section id="home" className="portfolio-hero">
      <div className="container hero-inner">
        <div className="hero-text-block">
          <p className="hero-tag">Frontend Developer</p>

          <h1>
            I build responsive business websites and MVPs with React, React
            Native, Firebase, and WordPress.
          </h1>

          <p className="hero-summary">
            I focus on creating clean, modern, and user-friendly digital
            products that solve real business problems.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              View Projects
            </a>
            <a
              href="https://github.com/Reine234"
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;