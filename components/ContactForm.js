"use client";
import Icon from "@/components/Icon";
import { site } from "@/lib/site";
import { useState } from "react";

const messages = {
  sent: "Thank you. Your message has been sent.",
  error: "Your message could not be sent. Please try again, or reach me on LinkedIn.",
  off: "This form is not open yet. Please reach me on LinkedIn for now.",
};

const ContactForm = () => {
  const [status, setStatus] = useState(site.web3formsKey ? "idle" : "off");

  const onSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const body = new FormData(form);
    setStatus("sending");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body,
      });
      const result = await response.json();
      if (!result.success) throw new Error(result.message);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <form onSubmit={onSubmit}>
      <input type="hidden" name="access_key" value={site.web3formsKey} />
      <input type="hidden" name="from_name" value={`${site.name} portfolio`} />
      {/* Spam trap: people never see it, bots tick it. */}
      <input type="checkbox" name="botcheck" className="d-none" tabIndex={-1} />
      <fieldset disabled={status === "off" || status === "sending"}>
        <div className="row">
          <div className="col-md-6">
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                className="form-control"
                autoComplete="name"
                placeholder="Your name"
                required
              />
              <span className="for-icon">
                <Icon name="user" />
              </span>
            </div>
          </div>
          <div className="col-md-6">
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                className="form-control"
                autoComplete="email"
                placeholder="you@example.com"
                required
              />
              <span className="for-icon">
                <Icon name="envelope" />
              </span>
            </div>
          </div>
          <div className="col-md-12">
            <div className="form-group">
              <label htmlFor="subject">What is this about?</label>
              <select id="subject" name="subject" className="form-control">
                <option>I want to build a product</option>
                <option>Automation or AI agents</option>
                <option>Website or marketing</option>
                <option>Support</option>
                <option>Something else</option>
              </select>
            </div>
          </div>
          <div className="col-md-12">
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                className="form-control"
                rows={4}
                placeholder="Tell me about your idea"
                required
              />
            </div>
          </div>
          <div className="col-md-12">
            <button type="submit" className="theme-btn">
              {status === "sending" ? "Sending..." : "Send Message"}{" "}
              <Icon name="angle-right" />
            </button>
          </div>
        </div>
      </fieldset>
      <p className="form-status" role="status">
        {messages[status]}
      </p>
      <p className="form-note">
        Your details are sent through Web3Forms and used only to reply to you.
      </p>
    </form>
  );
};

export default ContactForm;
