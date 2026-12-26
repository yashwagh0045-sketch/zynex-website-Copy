
import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [formStatus, setFormStatus] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowIntro(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);

    setFormStatus("Sending...");

    try {
      const response = await fetch(
        "https://formsubmit.co/ajax/aizynex01@gmail.com",
        {
          method: "POST",
          headers: {
            Accept: "application/json",
          },
          body: formData,
        }
      );

      const result = await response.json();

      if (response.ok && result.success) {
        setFormStatus("Thank you! Your message has been sent.");
        form.reset();
      } else {
        setFormStatus("Unable to send. Please try again.");
      }
    } catch {
      setFormStatus("Connection error. Please try again.");
    }
  };

  const services = [
    {
      number: "01",
      icon: "🤖",
      title: "AI DEVELOPMENT",
      description:
        "Exploring intelligent AI-powered solutions for real-world challenges.",
    },
    {
      number: "02",
      icon: "💻",
      title: "WEB DEVELOPMENT",
      description:
        "Modern, responsive and professional websites for the digital world.",
    },
    {
      number: "03",
      icon: "📱",
      title: "APP DEVELOPMENT",
      description:
        "Smart and user-friendly mobile application experiences.",
    },
    {
      number: "04",
      icon: "⚙️",
      title: "AUTOMATION",
      description:
        "Exploring automation to make everyday processes smarter.",
    },
  ];

  const team = [
    {
      initials: "YW",
      name: "Mr. Yash Wagh",
      role: "FOUNDER",
      description: "Founder – ZYNEX Technologies",
    },
    {
      initials: "AG",
      name: "Avdhut Galande",
      role: "CO-FOUNDER",
      description: "Co-Founder – ZYNEX Technologies",
    },
    {
      initials: "CK",
      name: "Chaitanya Kadam",
      role: "CO-FOUNDER",
      description: "Co-Founder – ZYNEX Technologies",
    },
    {
      initials: "SN",
      name: "Sai Navale",
      role: "MANAGER",
      description: "Manager – ZYNEX Technologies",
    },
  ];

  const products = [
    {
      number: "01",
      title: "PRODUCT 01",
      description: "Our first ZYNEX product will be showcased here.",
    },
    {
      number: "02",
      title: "PRODUCT 02",
      description: "New technology ideas are being explored.",
    },
    {
      number: "03",
      title: "PRODUCT 03",
      description: "Stay connected for upcoming innovations.",
    },
  ];

  return (
    <>
      {/* INTRO ANIMATION */}
      {showIntro && (
        <div className="intro-screen">
          <div className="intro-content">
            <img
              src="/zynex-logo.webp"
              alt="ZYNEX Technologies"
              className="intro-logo"
            />
            <p>INNOVATE. CREATE. INSPIRE.</p>
            <div className="intro-loader"></div>
          </div>
        </div>
      )}

      {/* NAVBAR */}
      <header className="navbar">
        <a href="#home" className="brand" onClick={closeMenu}>
          <img
            src="/zynex-logo.webp"
            alt="ZYNEX Technologies"
            className="brand-logo"
          />
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          ☰
        </button>

        <nav className={menuOpen ? "nav-links active" : "nav-links"}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#projects" onClick={closeMenu}>Projects</a>
          <a href="#products" onClick={closeMenu}>Products</a>
          <a href="#blog" onClick={closeMenu}>Blog</a>
          <a href="#team" onClick={closeMenu}>Our Team</a>
          <a href="#careers" onClick={closeMenu}>Careers</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>
      </header>

      <main>
        {/* HOME */}
        <section className="hero section" id="home">
          <div className="hero-content">
            <span className="eyebrow">
              WELCOME TO ZYNEX TECHNOLOGIES
            </span>

            <h1>
              BUILDING THE <span>FUTURE</span> WITH TECHNOLOGY.
            </h1>

            <p>
              Exploring the power of Artificial Intelligence, Software
              and Automation to create a smarter tomorrow.
            </p>

            <div className="hero-buttons">
              <a href="#services" className="btn-primary">
                EXPLORE SERVICES
              </a>

              <a href="#contact" className="btn-outline">
                CONTACT US
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="orbit orbit-one"></div>
            <div className="orbit orbit-two"></div>
            <div className="orbit orbit-three"></div>

            <div className="hero-logo-center">
              <img
                src="/zynex-logo.webp"
                alt="ZYNEX Technologies Logo"
              />
            </div>

            <div className="rocket-orbit">
              <span>🚀</span>
            </div>
          </div>

          <div className="hero-bottom">
            INNOVATE. CREATE. INSPIRE.
          </div>
        </section>

        {/* ABOUT */}
        <section className="about section" id="about">
          <div className="section-heading">
            <span>WHO WE ARE</span>
            <h2>
              ABOUT <span>ZYNEX</span>
            </h2>
          </div>

          <div className="about-content">
            <div>
              <h3>Technology for a Better Tomorrow.</h3>

              <p>
                ZYNEX Technologies is an emerging technology initiative
                focused on exploring innovative ideas in AI, software,
                automation and digital solutions.
              </p>

              <p>
                Our vision is to learn, create and develop technology
                that can make a meaningful difference.
              </p>
            </div>

            <div className="about-highlight">
              <img
                src="/zynex-logo.webp"
                alt="ZYNEX Logo"
                className="about-logo"
              />

              <h3>INNOVATION</h3>

              <p>
                Think beyond limits. Build beyond expectations.
              </p>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section className="services section" id="services">
          <div className="section-heading">
            <span>WHAT WE EXPLORE</span>
            <h2>
              OUR <span>SERVICES</span>
            </h2>
            <p>Ideas and technology for the next generation.</p>
          </div>

          <div className="services-grid">
            {services.map((service) => (
              <article
                className="service-card"
                key={service.number}
              >
                <span className="service-number">
                  {service.number}
                </span>

                <div className="service-icon">
                  {service.icon}
                </div>

                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <span className="service-line"></span>
              </article>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section className="projects section" id="projects">
          <div className="section-heading">
            <span>IDEAS IN DEVELOPMENT</span>
            <h2>
              OUR <span>PROJECTS</span>
            </h2>
          </div>

          <div className="project-showcase">
            <div className="project-visual">
              <div className="farm-icon">🌱</div>
              <div className="project-orbit"></div>
            </div>

            <div className="project-info">
              <span className="project-tag">
                CONCEPT PROJECT
              </span>

              <h3>SMART AGRICULTURE SYSTEM</h3>

              <p>
                Exploring how sensors, AI and automation could help
                improve agricultural monitoring and support smarter
                farming decisions.
              </p>

              <span className="project-status">
                CONCEPT / EXPLORATION
              </span>
            </div>
          </div>
        </section>

        {/* PRODUCTS */}
        <section className="products section" id="products">
          <div className="section-heading">
            <span>OUR INNOVATIONS</span>
            <h2>
              OUR <span>PRODUCTS</span>
            </h2>
            <p>
              Discover future products and innovations from ZYNEX.
            </p>
          </div>

          <div className="products-grid">
            {products.map((product) => (
              <article className="product-card" key={product.number}>
                <div className="product-placeholder">
                  <span>＋</span>
                </div>

                <span className="product-tag">COMING SOON</span>

                <h3>{product.title}</h3>
                <p>{product.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* BLOG */}
        <section className="blog section" id="blog">
          <div className="section-heading">
            <span>THOUGHTS & IDEAS</span>
            <h2>
              TECH <span>INSIGHTS</span>
            </h2>
          </div>

          <div className="simple-content-card">
            <div className="blog-icon">✦</div>

            <h3>THE FUTURE STARTS WITH AN IDEA.</h3>

            <p>
              We are exploring the possibilities of emerging
              technologies. Stay connected for future updates
              and insights from ZYNEX.
            </p>
          </div>
        </section>

        {/* LEADERSHIP TEAM */}
        <section className="founder section" id="team">
          <div className="section-heading">
            <span>THE PEOPLE BEHIND ZYNEX</span>

            <h2>
              OUR <span>LEADERSHIP TEAM</span>
            </h2>

            <p>
              Meet the team building the future with technology.
            </p>
          </div>

          <div className="team-grid">
            {team.map((member) => (
              <article className="team-card" key={member.initials}>
                <div className="team-photo-placeholder">
                  {member.initials}
                </div>

                <span className="team-role">{member.role}</span>

                <h3>{member.name}</h3>

                <p>{member.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* CAREERS */}
        <section className="careers section" id="careers">
          <div className="section-heading">
            <span>GROW WITH US</span>
            <h2>
              CAREER <span>OPPORTUNITIES</span>
            </h2>
          </div>

          <div className="simple-content-card">
            <h3>CREATE. LEARN. INNOVATE.</h3>

            <p>
              Interested in technology and innovation?
              Connect with us to explore future opportunities.
            </p>

            <a href="#contact" className="btn-primary">
              GET IN TOUCH
            </a>
          </div>
        </section>

        {/* CONTACT */}
        <section className="contact section" id="contact">
          <div className="section-heading">
            <span>LET'S CONNECT</span>

            <h2>
              CONTACT <span>US</span>
            </h2>

            <p>
              Have an idea or want to connect with ZYNEX?
            </p>
          </div>

          <div className="contact-content">
            <div className="contact-info">
              <h3>LET'S BUILD SOMETHING GREAT.</h3>

              <p>
                Share your ideas, questions or collaboration
                enquiries with us.
              </p>

              <div className="contact-detail">
                <span>✉</span>
                <a href="mailto:aizynex01@gmail.com">
                  aizynex01@gmail.com
                </a>
              </div>

              <div className="contact-detail">
                <span>📱</span>

                <a
                  href="https://wa.me/91XXXXXXXXXX"
                  target="_blank"
                  rel="noreferrer"
                >
                  Chat with us on WhatsApp
                </a>
              </div>

              <div className="contact-detail">
                <span>📍</span>
                <p>
                  Wavi, Sinnar, Nashik,
                  Maharashtra, India
                </p>
              </div>
            </div>

            <form
              className="contact-form"
              onSubmit={handleSubmit}
            >
              <input
                name="name"
                type="text"
                placeholder="Your Name"
                required
              />

              <input
                name="email"
                type="email"
                placeholder="Your Email"
                required
              />

              <input
                name="subject"
                type="text"
                placeholder="Subject"
                required
              />

              <textarea
                name="message"
                placeholder="Your Message"
                rows="5"
                required
              ></textarea>

              <button type="submit" className="btn-primary">
                SEND MESSAGE
              </button>

              <p>{formStatus}</p>
            </form>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <img
          src="/zynex-logo.webp"
          alt="ZYNEX Technologies"
          className="footer-logo"
        />

        <p>INNOVATE. CREATE. INSPIRE.</p>
        <p>Built in India. For a Brighter Tomorrow.</p>

        <small>
          © {new Date().getFullYear()} ZYNEX Technologies.
          All rights reserved.
        </small>
      </footer>
    </>
  );
}

export default App;
