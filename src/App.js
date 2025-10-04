import React from "react";
import "./App.css";

function App() {
  const services = [
    { name: "Flyers", description: "Eye-catching and professional flyers for your business." },
    { name: "Business Cards", description: "Creative, memorable business card designs." },
    { name: "Banners", description: "Custom banners for events and promotions." },
    { name: "Custom Designs", description: "Tailored designs for your unique needs." },
  ];

  const scrollToContact = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="home-container">
      <header className="header">
        <h1>Cally Design</h1>
        <p>Creative. Professional. Artistic.</p>
      </header>

      <section className="services">
        <h2>Our Services</h2>
        <div className="service-cards">
          {services.map((service, index) => (
            <div className="card" key={index}>
              <h3>{service.name}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="contact" id="contact">
        <h2>Contact Us</h2>
        <p>📞 +233594162339</p>
        <p>📧 israelcalista16@gmail.com</p>
        <button className="contact-button" onClick={scrollToContact}>
          Get in Touch
        </button>
      </section>

      <footer className="footer">
        <p>© 2025 Cally Design. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;
