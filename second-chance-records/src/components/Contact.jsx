import { useState } from 'react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
    e.target.reset();
    setTimeout(() => setSubmitted(false), 5000);
  }

  return (
    <section id="contact" className="py-20 px-4 bg-cream-100">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12 fade-in">
          <h2 className="font-serif text-4xl font-bold mb-3">Get in Touch</h2>
          <p className="text-ink/60">Questions? Requests? Just want to say hello?</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4 fade-in">
            <div>
              <label htmlFor="name" className="block text-sm font-medium mb-1">Name</label>
              <input type="text" id="name" name="name" required
                className="w-full px-4 py-3 rounded-xl border border-cream-300 bg-cream-50 focus:outline-none focus:ring-2 focus:ring-terra/50 focus:border-terra transition-colors" placeholder="Your name" />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-1">Email</label>
              <input type="email" id="email" name="email" required
                className="w-full px-4 py-3 rounded-xl border border-cream-300 bg-cream-50 focus:outline-none focus:ring-2 focus:ring-terra/50 focus:border-terra transition-colors" placeholder="your@email.com" />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium mb-1">Message</label>
              <textarea id="message" name="message" rows="5" required
                className="w-full px-4 py-3 rounded-xl border border-cream-300 bg-cream-50 focus:outline-none focus:ring-2 focus:ring-terra/50 focus:border-terra transition-colors resize-none" placeholder="How can we help?" />
            </div>
            <button type="submit"
              className="w-full bg-terra text-white py-3 rounded-xl font-medium hover:bg-terra-dark transition-colors">
              Send Message
            </button>
            {submitted && (
              <p className="text-center text-terra font-medium">Thanks for reaching out! We'll get back to you soon.</p>
            )}
          </form>

          {/* Contact info */}
          <div className="space-y-6 fade-in">
            <div className="bg-cream-50 rounded-2xl p-8 space-y-5">
              <ContactItem
                icon={<><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2Z"/><polyline points="22,6 12,13 2,6"/></>}
                title="Email">
                <a href="mailto:hello@secondchancerecords.ca" className="text-terra text-sm hover:underline">hello@secondchancerecords.ca</a>
              </ContactItem>

              <ContactItem
                icon={<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92Z"/>}
                title="Phone">
                <a href="tel:+15035551234" className="text-terra text-sm hover:underline">(503) 555-1234</a>
              </ContactItem>

              <ContactItem
                icon={<><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></>}
                title="Address">
                <p className="text-sm text-ink/70">5744 E Burnside St, Suite 104<br />Portland, OR 97215</p>
              </ContactItem>
            </div>
            <p className="text-sm text-ink/50 text-center">We typically respond within 24 hours.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactItem({ icon, title, children }) {
  return (
    <div className="flex items-start gap-4">
      <div className="w-10 h-10 rounded-full bg-terra/10 flex items-center justify-center flex-shrink-0">
        <svg className="w-5 h-5 text-terra" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">{icon}</svg>
      </div>
      <div>
        <h4 className="font-semibold text-sm">{title}</h4>
        {children}
      </div>
    </div>
  );
}
