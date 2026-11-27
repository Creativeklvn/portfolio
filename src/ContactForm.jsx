import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

const ContactForm = () => {
  const form = useRef();
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    if (sending) return;
    setSending(true);
    setStatus("Sending…");

    emailjs
      .sendForm(
        "service_z5ttizc",
        "template_lzqaihv",
        form.current,
        "7kHmBGrN0QtvcrqN3"
      )
      .then(
        () => {
          setStatus("Message sent successfully!");
          form.current.reset();
        },
        () => {
          setStatus("Your message could not be sent. Please try again or use the email link.");
        }
      )
      .finally(() => setSending(false));
  };

  return (
    <div className="contact-container" >
      
      <form ref={form} id="contact-form" onSubmit={sendEmail}>
        <label htmlFor="name">Name</label>
        <input
          type="text"
          id="name"
          autoComplete="name"
          name="from_name"
          placeholder="Your name"
          required
        />
        <label htmlFor="email">Email</label>
        <input
          type="email"
          id="email"
          autoComplete="email"
          name="from_email"
          placeholder="Your email"
          required
        />
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          rows="5"
          placeholder="Your message"
          required
        ></textarea>
        <button className="button primary" type="submit" disabled={sending}>Send message</button>
      </form>
      <p id="status" role="status">{status}</p>
    </div>
  );
};

export default ContactForm;
