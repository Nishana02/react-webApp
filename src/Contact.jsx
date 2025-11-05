import React from "react";

function Contact() {
  return (
    <div style={styles.container}>
      <h2 style={styles.title}>📞 Contact Us</h2>
      <p style={styles.intro}>
        Have questions about React or feedback for our community? We’d love to hear from you!
      </p>

      <div style={styles.infoBox}>
        <p>📧 <strong>Email:</strong> reactinfo@example.com</p>
        <p>🌐 <strong>Website:</strong> <a href="https://react.dev" target="_blank" rel="noreferrer">www.react.dev</a></p>
        <p>📍 <strong>Address:</strong> Kochi, Kerala, India</p>
      </div>

      <div style={styles.formContainer}>
        <h3>Send us a message</h3>
        <p>Our team will respond as soon as possible.</p>
        <form style={styles.form}>
          <input type="text" placeholder="Your Name" style={styles.input} />
          <input type="email" placeholder="Your Email" style={styles.input} />
          <textarea placeholder="Your Message" rows="4" style={styles.textarea}></textarea>
          <button type="submit" style={styles.button}>Send Message</button>
        </form>
      </div>

      <p style={styles.thankyou}>
        Thank you for visiting <strong>React!</strong> Keep exploring and keep building. ⚛️
      </p>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    padding: "2rem",
    maxWidth: "500px",
    margin: "80px auto",
    backgroundColor:"#61dafb",
    borderRadius: "10px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
    marginTop:"100px"
  },
  title: {
    fontSize: "2rem",
    marginBottom: "1rem",
    color: "#333",
  },
  intro: {
    marginBottom: "1.5rem",
    color: "#555",
  },
  infoBox: {
    textAlign: "left",
    marginBottom: "2rem",
    lineHeight: "1.8",
  },
  formContainer: {
    marginBottom: "2rem",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "0.8rem",
  },
  input: {
    padding: "10px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  textarea: {
    padding: "10px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  button: {
    backgroundColor: "#61dafb",
    color: "#000",
    border: "none",
    padding: "10px",
    borderRadius: "5px",
    cursor: "pointer",
    fontWeight: "bold",
  },
  thankyou: {
    marginTop: "1rem",
    color: "#333",
  },
};

export default Contact;
