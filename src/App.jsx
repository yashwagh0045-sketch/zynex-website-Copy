
import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [formStatus, setFormStatus] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => setShowIntro(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  const whatsappLink = "https://wa.me/919881970904";

  const services = [
    {
      icon: "🤖",
      title: "AI DEVELOPMENT",
      desc: "Intelligent AI-powered solutions for tomorrow."
    },
    {
      icon: "💻",
      title: "WEB DEVELOPMENT",
      desc: "Modern and professional website development."
    },
    {
      icon: "📱",
      title: "APP DEVELOPMENT",
      desc: "Smart mobile applications and digital experiences."
    },
    {
      icon: "⚙️",
      title: "AUTOMATION",
      desc: "Innovative automation and smart technology."
    }
  ];

  const products = [
    { number: "01", title: "PRODUCT ONE" },
    { number: "02", title: "PRODUCT TWO" },
    { number: "03", title: "PRODUCT THREE" }
  ];

  const team = [
    {
      image: "/yash.webp",
      name: "Mr. Yash Wagh",
      role: "FOUNDER"
    },
    {
      image: "/avdhut.webp",
      name: "Avdhut Galande",
      role: "CO-FOUNDER"
    },
    {
      image: "/chaitanya.webp",
      name: "Chaitanya Kadam",
      role: "CO-FOUNDER"
    },
    {
      image: "/sai.webp",
      name: "Sai Navale",
      role: "MANAGER"
    }
  ];

  const closeMenu = () => setMenuOpen(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus("Sending...");

    const formData = new FormData(e.target);

    try {
      const response = await fetch(
        "https://formsubmit.co/ajax/aizynex01@gmail.com",
        {
          method: "POST",
          body: formData
        }
      );

      const result = await response.json();

      if (result.success === true || result.success === "true") {
        setFormStatus("Message sent successfully!");
        e.target.reset();
      } else {
        setFormStatus("Message could not be sent. Please try again.");
      }
    } catch {
      setFormStatus("Something went wrong. Please try again.");
    }
  };

  if (showIntro) {
    return (
      <div className="intro-screen">
        <img src="/zynex-logo.webp" alt="ZYNEX Technologies" />
        <p>INNOVATE. CREATE. INSPIRE.</p>
      </div>
    );
  }

  return (
    <div className="app">

      {/* NAVBAR */}
      <nav className="navbar">
        <a href="#home" className="brand" onClick={closeMenu}>
          <img src="/zynex-logo.webp" alt="ZYNEX Logo" />
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

        <div className={`nav-links ${menuOpen ? "active" : ""}`}>
          {[
            "Home",
            "About",
            "Services",
            "Products",
            "Projects",
            "Team",
            "Contact"
          ].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={closeMenu}
            >
              {item}
            </a>
          ))}
        </div>
      </nav>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-content">
          <p className="hero-tag">
            WELCOME TO ZYNEX TECHNOLOGIES
          </p>

          <h1>
            BUILDING THE FUTURE
            <br />
            WITH <span>TECHNOLOGY</span>
          </h1>

          <p>
            We believe in innovation, creativity and technology
            to build a smarter tomorrow.
          </p>

          <div className="hero-buttons">
            <a href="#services" className="primary-btn">
              EXPLORE MORE
            </a>

            <a href="#contact" className="secondary-btn">
              CONTACT US
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="orbit">
            <div className="orbit-center">Z</div>
          </div>
          <div className="hero-symbol">✦</div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="section about-section" id="about">
        <p className="section-tag">WHO WE ARE</p>
        <h2>ABOUT <span>ZYNEX</span></h2>

        <p className="section-description">
          ZYNEX Technologies is an innovation-focused technology
          brand driven by creativity, ideas and the power of
          modern technology. Our vision is to explore new
          possibilities and create solutions for a smarter future.
        </p>

        <h3 className="about-tagline">
          INNOVATE. CREATE. INSPIRE.
        </h3>
      </section>

      {/* SERVICES */}
      <section className="section services-section" id="services">
        <p className="section-tag">WHAT WE DO</p>
        <h2>OUR <span>SERVICES</span></h2>

        <div className="services-grid">
          {services.map((service) => (
            <div className="service-card" key={service.title}>
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="section products-section" id="products">
        <p className="section-tag">OUR INNOVATIONS</p>
        <h2>OUR <span>PRODUCTS</span></h2>

        <p className="section-description">
          New original ZYNEX products are coming soon.
        </p>

        <div className="products-grid">
          {products.map((product) => (
            <div className="product-card" key={product.number}>
              <div className="product-placeholder">
                <span>PRODUCT {product.number}</span>
                <h3>COMING SOON</h3>
              </div>
              <p>{product.title}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section className="section projects-section" id="projects">
        <p className="section-tag">IDEAS & EXPLORATION</p>
        <h2>OUR <span>PROJECTS</span></h2>

        <div className="project-card">
          <div className="project-icon">🌱</div>
          <h3>SMART AGRICULTURE SYSTEM</h3>
          <p>
            A concept exploring smart farming through sensors,
            automation and intelligent technology.
          </p>
          <span className="project-status">CONCEPT PROJECT</span>
        </div>
      </section>

      {/* TEAM */}
      <section className="section team-section" id="team">
        <p className="section-tag">THE PEOPLE BEHIND ZYNEX</p>
        <h2>OUR <span>TEAM</span></h2>

        <p className="section-description">
          Meet the people behind our vision and innovation.
        </p>

        <div className="team-grid">
          {team.map((member) => (
            <div className="team-card" key={member.name}>
              <div className="team-image-wrapper">
                <img
                  src={member.image}
                  alt={member.name}
                  className="team-photo"
                  loading="lazy"
                />
              </div>

              <h3>{member.name}</h3>
              <p>{member.role}</p>
              <span className="team-line"></span>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className="section contact-section" id="contact">
        <p className="section-tag">GET IN TOUCH</p>
        <h2>CONTACT <span>US</span></h2>

        <div className="contact-grid">
          <div className="contact-info">
            <h3>LET'S CONNECT</h3>

            <p>
              Have an idea? Let's create something amazing together.
            </p>

            <div className="contact-detail">
              📧{" "}
              <a href="mailto:aizynex01@gmail.com">
                aizynex01@gmail.com
              </a>
            </div>

            <div className="contact-detail">
              📍 Wavi, Sinnar, Nashik, Maharashtra, India
            </div>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp-button"
            >
              🟢 Chat with us on WhatsApp
            </a>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              required
            />

            <input
              type="text"
              name="subject"
              placeholder="Subject"
              required
            />

            <textarea
              name="message"
              placeholder="Your Message"
              rows="5"
              required
            />

            <input
              type="hidden"
              name="_subject"
              value="New ZYNEX Website Enquiry"
            />

            <button type="submit">SEND MESSAGE</button>

            {formStatus && <p>{formStatus}</p>}
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <img src="/zynex-logo.webp" alt="ZYNEX Technologies" />

        <h3>INNOVATE. CREATE. INSPIRE.</h3>
        <p>Built in India. For a Brighter Tomorrow.</p>

        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
        >
          WhatsApp: +91 98819 70904
        </a>

        <p className="copyright">
          © {new Date().getFullYear()} ZYNEX Technologies.
          All Rights Reserved.
        </p>
      </footer>

    </div>
  );
}

export default App;
