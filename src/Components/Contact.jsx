import { useState } from "react";
import {
  CheckCircle2,
  Brain,
  Settings,
  Database,
  Code2,
  ArrowRight,
} from "lucide-react";

const benefits = [
  "AI Powered Manufacturing Automation",
  "ERP & Business System Integration",
  "Custom Software Solutions",
  "Data Driven Business Decisions",
];

const services = [
  {
    name: "AI Solutions",
    icon: Brain,
  },
  {
    name: "Business Automation",
    icon: Settings,
  },
  {
    name: "Data Management",
    icon: Database,
  },
  {
    name: "Custom Software Development",
    icon: Code2,
  },
];

export default function Contact() {
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setResult("Sending...");

    const formData = new FormData(event.target);

    formData.append(
      "access_key",
      "f4d52b7d-b32d-4bc0-922a-8a3784ecb592"
    );

    formData.append(
      "subject",
      "New Manufacturing Consultation Request"
    );

    formData.append(
      "from_name",
      "SoftTechCloud Website"
    );

    try {
      const response = await fetch(
        "https://api.web3forms.com/submit",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();

      if (data.success) {
        setResult(
          "✅ Message sent successfully! We will contact you soon."
        );
        event.target.reset();
      } else {
        setResult(
          "❌ Failed to send message. Try again."
        );
      }
    } catch {
      setResult(
        "❌ Network error. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-24 bg-[#faf9f6] scroll-mt-24"
    >
      <div
        className="
          max-w-7xl
          mx-auto
          px-6
          grid
          lg:grid-cols-2
          gap-14
          items-center
        "
      >
        {/* Left Content */}
        <div>
          <p
            className="
              text-cyan-600
              font-semibold
              mb-3
            "
          >
            CONTACT US
          </p>

          <h2
            className="
              text-4xl
              md:text-5xl
              font-bold
              text-slate-900
              leading-tight
            "
          >
            Ready to Build a
            <br />

            <span
              className="
                text-transparent
                bg-clip-text
                bg-gradient-to-r
                from-blue-600
                to-cyan-500
              "
            >
              Smarter Manufacturing Business?
            </span>
          </h2>

          <p
            className="
              mt-6
              text-slate-600
              text-lg
              leading-relaxed
            "
          >
            Let's discuss your goals and create a technology
            roadmap tailored for your manufacturing business.
          </p>

          <div className="mt-8 space-y-4">
            {benefits.map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-3"
              >
                <CheckCircle2
                  className="text-cyan-500"
                  size={22}
                />

                <p className="text-slate-700">
                  {item}
                </p>
              </div>
            ))}
          </div>

          <div
            className="
              grid
              grid-cols-2
              gap-4
              mt-10
            "
          >
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <div
                  key={index}
                  className="
                    p-4
                    rounded-xl
                    bg-white
                    border
                    border-slate-200
                    hover:shadow-lg
                    transition
                  "
                >
                  <Icon
                    className="
                      text-blue-600
                      mb-3
                    "
                  />

                  <p
                    className="
                      font-semibold
                      text-slate-800
                      text-sm
                    "
                  >
                    {service.name}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Contact Form */}
        <div
          className="
            bg-white
            rounded-3xl
            shadow-xl
            border
            border-slate-200
            p-8
          "
        >
          <h3
            className="
              text-2xl
              font-bold
              text-slate-900
              mb-6
            "
          >
            Get Your FREE Manufacturing Consultation
          </h3>

          <form
            onSubmit={onSubmit}
            className="space-y-5"
          >            <input
              required
              type="text"
              name="name"
              placeholder="Your Name"
              className="contactInput"
            />

            <input
              required
              type="email"
              name="email"
              placeholder="Your Email"
              className="contactInput"
            />

            <input
              type="text"
              name="company"
              placeholder="Company Name"
              className="contactInput"
            />

            <select
              name="segment"
              className="contactInput"
              required
            >
              <option value="">
                Manufacturing Segment
              </option>
              <option>Automotive</option>
              <option>Engineering</option>
              <option>Textile</option>
              <option>Pharmaceutical</option>
              <option>Other</option>
            </select>

            <textarea
              required
              name="message"
              rows="4"
              placeholder="Your Message"
              className="contactInput resize-none"
            />

            <select
              name="service"
              className="contactInput"
            >
              <option value="">
                Services Required
              </option>
              <option>AI Solutions</option>
              <option>Automation</option>
              <option>ERP Integration</option>
              <option>Custom Software</option>
            </select>

            <select
              name="budget"
              className="contactInput"
            >
              <option value="">
                Project Budget
              </option>
              <option>Below ₹50,000</option>
              <option>₹50,000 - ₹2 Lakh</option>
              <option>₹2 Lakh - ₹5 Lakh</option>
              <option>Above ₹5 Lakh</option>
            </select>

            <button
              disabled={loading}
              type="submit"
              className="
                w-full
                flex
                justify-center
                items-center
                gap-3
                py-4
                rounded-xl
                bg-gradient-to-r
                from-blue-600
                to-cyan-500
                text-white
                font-semibold
                hover:scale-[1.02]
                transition
                shadow-lg
                disabled:opacity-50
              "
            >
              {loading
                ? "Sending..."
                : "Get My FREE Manufacturing Consultation"}

              <ArrowRight size={18} />
            </button>

            <p
              className="
                text-center
                text-sm
                mt-4
                text-slate-600
              "
            >
              {result}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}