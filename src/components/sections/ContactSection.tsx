import { useState } from "react";
import styles from "./ContactSection.module.scss";
import Button from "@/components/ui/Button";
import leavesCorner from "@/assets/images/leaves-corner-2.png";

export default function ContactSection() {
  const [contactForm, setContactForm] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });
  const [contactSubmitted, setContactSubmitted] = useState(false);

  return (
    <section className={styles.contact} id="contact">
      <img
        src={leavesCorner}
        alt=""
        aria-hidden
        className={styles.contactLeaves}
      />
      <div className={styles.contactInner}>
        <div className={styles.contactLeft}>
          <h2 className={styles.contactTitle}>LET'S START YOUR PROJECT</h2>
          <p className={styles.contactText}>
            Send us an email and let us know everything you want out of your new
            landscaping project. We'll be in touch within one business day to
            discuss your vision, timeline, and how we can help bring it to life.
          </p>
        </div>

        <div className={styles.contactRight}>
          {contactSubmitted ? (
            <div className={styles.contactSuccess}>
              <p className={styles.contactSuccessTitle}>Message received!</p>
              <p>We'll be in touch within one business day.</p>
            </div>
          ) : (
            <form
              className={styles.contactForm}
              onSubmit={(e) => {
                e.preventDefault();
                setContactSubmitted(true);
              }}
              noValidate
            >
              <div className={styles.contactFormRow}>
                <div className={styles.contactFormGroup}>
                  <label htmlFor="contact-name">Your Name *</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    placeholder="Jane Smith"
                    autoComplete="name"
                    required
                    value={contactForm.name}
                    onChange={(e) =>
                      setContactForm((f) => ({ ...f, name: e.target.value }))
                    }
                  />
                </div>
                <div className={styles.contactFormGroup}>
                  <label htmlFor="contact-phone">Phone Number</label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    placeholder="(204) 000-0000"
                    autoComplete="tel"
                    value={contactForm.phone}
                    onChange={(e) =>
                      setContactForm((f) => ({ ...f, phone: e.target.value }))
                    }
                  />
                </div>
              </div>
              <div className={styles.contactFormGroup}>
                <label htmlFor="contact-email">Email Address *</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  placeholder="jane@example.com"
                  autoComplete="email"
                  required
                  value={contactForm.email}
                  onChange={(e) =>
                    setContactForm((f) => ({ ...f, email: e.target.value }))
                  }
                />
              </div>
              <div className={styles.contactFormGroup}>
                <label htmlFor="contact-message">
                  Tell Us About Your Project
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  placeholder="What kind of work are you looking to have done? What's your timeline?"
                  value={contactForm.message}
                  onChange={(e) =>
                    setContactForm((f) => ({ ...f, message: e.target.value }))
                  }
                />
              </div>
              <Button
                type="submit"
                variant="primary"
                size="lg"
                className={styles.contactFormSubmit}
              >
                Send Message
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
