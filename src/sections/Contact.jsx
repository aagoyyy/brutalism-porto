import { contact } from "../data/profile";

function Contact() {
  const { email, socials } = contact;

  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="contact-main">
        <h2 id="contact-title">Let’s talk.</h2>

        {email ? (
          <a className="contact-email" href={`mailto:${email}`}>
            {email}
          </a>
        ) : (
          <p className="contact-email">Your email goes here</p>
        )}

        <ul className="contact-socials">
          {socials.map(({ label, url }) => (
            <li key={label}>
              {url ? (
                <a href={url} target="_blank" rel="noopener noreferrer">
                  {label}
                </a>
              ) : (
                <span>{label} (soon)</span>
              )}
            </li>
          ))}
        </ul>
      </div>

      <img
        className="contact-camera"
        src="/camera/camera-27.webp"
        alt=""
        width="1000"
        height="1000"
        loading="lazy"
      />

      <footer>
        <span>© AGOYY 2026</span>
        <a href="#home">Back to top</a>
      </footer>
    </section>
  );
}

export default Contact;
