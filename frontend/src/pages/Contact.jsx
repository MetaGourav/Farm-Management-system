import { useState } from 'react';

function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <section className="section-card" style={{ maxWidth: 680, margin: '0 auto' }}>
      <h2>Contact Us</h2>
      <p style={{ marginBottom: '1.5rem' }}>
        Have a question or feedback? Send us a message and we'll get back to you shortly.
      </p>

      {sent && (
        <div className="alert" style={{ marginBottom: '1rem' }}>
          ✅ Message sent successfully!
        </div>
      )}

      <form
        className="form-grid"
        action="/contact.php"
        method="post"
        onSubmit={() => setSent(true)}
      >
        <input type="hidden" name="btnSubmit" value="1" />

        <div style={{ display: 'grid', gap: '0.9rem', gridTemplateColumns: '1fr 1fr' }}>
          <input
            className="form-control"
            name="txtName"
            placeholder="👤  Full Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input
            className="form-control"
            type="email"
            name="txtEmail"
            placeholder="✉️  Email Address"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <input
          className="form-control"
          name="txtPhone"
          placeholder="📞  Phone Number"
          value={formData.phone}
          onChange={handleChange}
          required
        />

        <textarea
          className="form-control"
          name="txtMsg"
          placeholder="💬  Your message..."
          rows="5"
          value={formData.message}
          onChange={handleChange}
          required
        />

        <button type="submit" className="button" style={{ width: '100%', justifyContent: 'center' }}>
          Send Message 🚀
        </button>
      </form>
    </section>
  );
}

export default Contact;
