import { useState, useEffect } from 'react';
import {
  FiMail,
  FiGithub,
  FiLinkedin,
  FiArrowRight,
  FiSend,
  FiCheckCircle,
  FiX,
} from 'react-icons/fi';
import './Contact.css';

const SOCIALS = [
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/Myst-fib',
    icon: <FiGithub aria-hidden="true" />,
    handle: '@Myst-fib',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/patrick-cantero/',
    icon: <FiLinkedin aria-hidden="true" />,
    handle: '@patrick-cantero',
  },
];

const EMPTY_FORM = { name: '', email: '', message: '' };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = 'Please enter your name.';
  if (!values.email.trim()) errors.email = 'Please enter your email.';
  else if (!EMAIL_PATTERN.test(values.email.trim()))
    errors.email = 'Please enter a valid email address.';
  if (!values.message.trim()) errors.message = 'Please write a message.';
  return errors;
}

function Contact() {
  const [values, setValues] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [toast, setToast] = useState(null);

  // Auto-hide the success toast after 5 seconds
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 5000);
    return () => clearTimeout(timer);
  }, [toast]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    // Clear that field's error as the user fixes it
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    // No backend needed for this challenge: show a success alert (toast) instead.
    setToast({ name: values.name.trim() });
    setValues(EMPTY_FORM);
  };

  return (
    <section id="contact" className="contact">
      {/* Ambient glow */}
      <div className="contact__glow contact__glow--left" aria-hidden="true" />
      <div className="contact__glow contact__glow--right" aria-hidden="true" />

      <div className="container contact__inner">
        <div className="contact__grid">
          {/* ── Left: CTA ── */}
          <div className="contact__cta">
            <span className="contact__eyebrow">Get In Touch</span>

            <h2 className="contact__headline">
              Let's build something<br />
              <span className="contact__anim">worth remembering.</span>
            </h2>

            <p className="contact__body">
              Looking for a QA tester or a frontend developer for an internship or a project?
              My inbox is always open — reach out and I'll get back to you soon.
            </p>

            <a
              href="mailto:patrickcantero26@gmail.com"
              className="contact__mailto"
              aria-label="Send me an email"
            >
              <FiMail aria-hidden="true" />
              <span>patrickcantero26@gmail.com</span>
              <FiArrowRight className="contact__mailto-arrow" aria-hidden="true" />
            </a>
          </div>

          {/* ── Right: Contact form ── */}
          <form className="contact__form" onSubmit={handleSubmit} noValidate>
            <div className="contact__field">
              <label htmlFor="contact-name" className="contact__label">Name</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Your name"
                className={`contact__input ${errors.name ? 'has-error' : ''}`}
                value={values.name}
                onChange={handleChange}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'contact-name-error' : undefined}
              />
              {errors.name && (
                <span id="contact-name-error" className="contact__error" role="alert">
                  {errors.name}
                </span>
              )}
            </div>

            <div className="contact__field">
              <label htmlFor="contact-email" className="contact__label">Email</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                className={`contact__input ${errors.email ? 'has-error' : ''}`}
                value={values.email}
                onChange={handleChange}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'contact-email-error' : undefined}
              />
              {errors.email && (
                <span id="contact-email-error" className="contact__error" role="alert">
                  {errors.email}
                </span>
              )}
            </div>

            <div className="contact__field">
              <label htmlFor="contact-message" className="contact__label">Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows="5"
                placeholder="Write your message here..."
                className={`contact__input contact__textarea ${errors.message ? 'has-error' : ''}`}
                value={values.message}
                onChange={handleChange}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
              />
              {errors.message && (
                <span id="contact-message-error" className="contact__error" role="alert">
                  {errors.message}
                </span>
              )}
            </div>

            <button type="submit" className="contact__submit">
              <span>Send message</span>
              <FiSend aria-hidden="true" />
            </button>
          </form>
        </div>

        {/* ── Social links ── */}
        <div className="contact__socials">
          <span className="contact__socials-label">Find me elsewhere</span>

          <div className="contact__social-list">
            {SOCIALS.map((s) => (
              <a
                key={s.id}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="contact__social-item"
                aria-label={`Visit my ${s.label} profile`}
              >
                <span className="contact__social-icon">{s.icon}</span>
                <div className="contact__social-text">
                  <span className="contact__social-name">{s.label}</span>
                  <span className="contact__social-handle">{s.handle}</span>
                </div>
                <FiArrowRight className="contact__social-arrow" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* ── Success toast ── */}
      {toast && (
        <div className="contact__toast" role="status" aria-live="polite">
          <FiCheckCircle className="contact__toast-icon" aria-hidden="true" />
          <div className="contact__toast-text">
            <strong>Message sent!</strong>
            <span>Thanks, {toast.name}. I'll get back to you soon.</span>
          </div>
          <button
            type="button"
            className="contact__toast-close"
            aria-label="Dismiss notification"
            onClick={() => setToast(null)}
          >
            <FiX aria-hidden="true" />
          </button>
        </div>
      )}
    </section>
  );
}

export default Contact;