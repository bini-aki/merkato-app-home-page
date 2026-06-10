"use client";

export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Message Sent Successfully!");

    e.target.reset();
  };

  return (
    <section id="contact" className="contact">
      <h2>Contact Me</h2>

     <form
  action="https://formsubmit.co/biniamaklilu38@gmail.com"
  method="POST"
  onSubmit={handleSubmit}
  className="contact-form"
>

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
    type="tel"
    name="phone"
    placeholder="Phone Number"
    required
  />

  <textarea
    name="message"
    placeholder="Write your message here..."
    rows="6"
    required
  ></textarea>

  <button type="submit">
    Send Message
  </button>

    <h2>Contact Me</h2>

      <p>Email: biniamaklilu38@email.com</p>

      <p>Telegram: @Phenix_12</p>

      <a
        href="https://github.com/Bini-aki"
        target="_blank"
        className="github-btn"
      >
        Visit My GitHub
      </a>

</form>
 </section>
  );
}