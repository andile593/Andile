import { useState } from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import { FaLinkedin, FaGithub } from "react-icons/fa";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/myegpvav";
const EMAIL = "andilemhlanga16@gmail.com";

const inputClass =
  "w-full rounded-md border border-gray-300 px-4 py-3 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-black";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");
  const [submitError, setSubmitError] = useState("");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError("");
    setSubmitMessage("");

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(formData),
      });
      if (!response.ok) throw new Error("Submission failed");

      setSubmitMessage("Thank you for your message! I'll get back to you soon.");
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => setSubmitMessage(""), 6000);
    } catch {
      setSubmitError(`Something went wrong. Please email me directly at ${EMAIL}.`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    { icon: Mail, text: EMAIL, href: `mailto:${EMAIL}` },
    { icon: Phone, text: "+27 83 929 5523", href: "tel:+27839295523" },
    { icon: MapPin, text: "Johannesburg, South Africa", href: null },
  ];

  const socialLinks = [
    { icon: FaLinkedin, href: "https://www.linkedin.com/in/andile-mhlanga20/", label: "LinkedIn" },
    { icon: FaGithub, href: "https://github.com/andile593", label: "GitHub" },
  ];

  return (
    <section id="contact" className="scroll-mt-20 px-6 py-16">
      <div className="mx-auto max-w-4xl">
        <div className="mb-12 text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-gray-600">Contact</p>
          <h2 className="mb-6 text-4xl font-bold leading-tight text-gray-900">Get in touch</h2>
          <p className="mx-auto max-w-2xl text-gray-700">
            Hiring, or have a project in mind? Send me a message, email me directly, or find me on
            GitHub and LinkedIn.
          </p>
        </div>

        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <h3 className="mb-6 text-xl font-bold text-gray-900">Send a message</h3>
            <div aria-live="polite">
              {submitMessage && (
                <div className="mb-4 rounded-md border border-green-200 bg-green-50 p-4">
                  <p className="text-green-900">{submitMessage}</p>
                </div>
              )}
              {submitError && (
                <div role="alert" className="mb-4 rounded-md border border-red-200 bg-red-50 p-4">
                  <p className="text-red-900">{submitError}</p>
                </div>
              )}
            </div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-semibold text-gray-900">Name</label>
                <input type="text" id="name" name="name" autoComplete="name" value={formData.name} onChange={handleInputChange} required className={inputClass} />
              </div>
              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-semibold text-gray-900">Email</label>
                <input type="email" id="email" name="email" autoComplete="email" value={formData.email} onChange={handleInputChange} required className={inputClass} />
              </div>
              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-semibold text-gray-900">Message</label>
                <textarea id="message" name="message" value={formData.message} onChange={handleInputChange} required rows={5} className={`${inputClass} resize-none`} />
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-md bg-black py-3 font-semibold text-white transition-colors hover:bg-gray-800 disabled:opacity-50"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>

          <div className="space-y-8">
            <div>
              <h3 className="mb-6 text-xl font-bold text-gray-900">Contact details</h3>
              <ul className="space-y-4">
                {contactInfo.map((item) => {
                  const Icon = item.icon;
                  const content = (
                    <span className="flex items-center space-x-4">
                      <Icon aria-hidden="true" className="h-5 w-5 text-gray-600" />
                      <span className="text-gray-900">{item.text}</span>
                    </span>
                  );
                  return (
                    <li key={item.text}>
                      {item.href ? (
                        <a href={item.href} className="block hover:opacity-75">{content}</a>
                      ) : (
                        content
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
            <div>
              <h3 className="mb-6 text-xl font-bold text-gray-900">Elsewhere</h3>
              <div className="flex space-x-4">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 transition-colors hover:bg-black hover:text-white"
                    >
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
