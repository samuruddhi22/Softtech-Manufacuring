import {
  
  FaArrowUp,
  FaFacebook,
  FaIndustry,
  FaInstagram,
  FaLinkedinIn,
  FaMailBulk,
  FaMap,
  FaPhone,
  FaYoutube,
} from "react-icons/fa";
import logo from "../assets/llogo.png";
const quickLinks = [
  "Home",
  "Manufacturing Challenges",
  "Solutions",
  "Why Choose Us",
  "Success Stories",
  "FAQ",
  "Contact",
];
const services = [
  "AI Assistants",
  "CRM for Manufacturers",
  "ERP Integration",
  "Manufacturing Automation",
  "Business Intelligence",
  "Custom Manufacturing Software",
  "Cloud Solutions",
  "Digital Transformation",
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#040B1E] border-t border-cyan-500/20">

      {/* Background Grid */}
      <div className="absolute inset-0 opacity-[0.04] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:60px_60px]" />

      {/* Glow */}
      <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/20 blur-[120px]" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-20">

        {/* CTA */}

        <div className="mb-20 rounded-3xl border border-cyan-500/20 bg-gradient-to-r from-cyan-500/10 to-blue-600/10 p-10 text-center">

          <h2 className="text-3xl lg:text-4xl font-bold text-white">
            Ready to Modernize Your Manufacturing Business?
          </h2>

          <p className="mt-4 max-w-3xl mx-auto text-slate-300 leading-8">
            Let's discuss how AI, CRM, ERP and automation can transform
            your manufacturing operations and accelerate business growth.
          </p>

          <a
            href="#contact"
            className="inline-flex items-center gap-3 mt-8 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-8 py-4 font-semibold text-white transition hover:scale-105"
          >
            Book FREE Manufacturing Consultation
          </a>

        </div>

        {/* Footer Grid */}

        <div className="grid gap-14 lg:grid-cols-4">

          {/* Company */}

          <div>

            <img
              src={logo}
              alt="SoftTechCloud"
              className="h-20 mb-8"
            />

            <p className="text-slate-400 leading-8">
              Helping manufacturers grow through AI,
              Automation, CRM, ERP and Digital
              Transformation solutions that improve
              productivity and business performance.
            </p>

            {/* Social */}

            <div className="flex gap-4 mt-10">
             {[FaInstagram, FaLinkedinIn, FaFacebook, FaYoutube].map((Icon, index) => (

                <a
                  key={index}
                  href="#"
                  className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-700 text-slate-300 transition hover:border-cyan-400 hover:bg-cyan-500 hover:text-white"
                >
                  <Icon size={20} />
                </a>

              ))}

            </div>

            {/* Manufacturing */}

            <div className="mt-12 rounded-2xl border border-slate-700 bg-[#0E1730] p-5">

              <
                FaIndustry
                size={40}
                className="text-cyan-400 mb-3"
              />

              <h3 className="text-white font-semibold">
                Manufacturing Technology Partner
              </h3>

              <p className="mt-2 text-sm text-slate-400 leading-6">
                Helping manufacturers automate,
                digitize and scale with modern software.
              </p>

            </div>

          </div>
          <div>

            <h3 className="text-2xl font-bold text-white mb-8">
              Quick Links
            </h3>

            <ul className="space-y-5">

              {quickLinks.map((item) => (

                <li key={item}>

                  <a
                    href="#"
                    className="flex items-center gap-3 text-slate-400 transition hover:text-cyan-400"
                  >
                    <FaArrowUp size={16} />

                    {item}
                  </a>
       </li>
              ))}
            </ul>
          </div>
          <div>

            <h3 className="text-2xl font-bold text-white mb-8">
              Manufacturing Solutions
            </h3>

            <ul className="space-y-5">

              {services.map((item) => (

                <li key={item}>

                  <a
                    href="#"
                    className="flex items-center gap-3 text-slate-400 transition hover:text-cyan-400"
                  >

                    <FaArrowUp size={16} />

                    {item}

                  </a>

                </li>

              ))}

            </ul>

          </div>

          {/* Contact */}

          <div>

            <h3 className="text-2xl font-bold text-white mb-8">
              Contact
            </h3>

            <div className="space-y-8">

           <div className="flex gap-4">
  <FaMailBulk className="text-cyan-400 mt-1 flex-shrink-0" />

  <a
    href="mailto:info@softtechcloud.com"
    className="text-slate-300 hover:text-cyan-400 transition break-all"
  >
    info@softtechcloud.com
  </a>
</div>

             <div className="flex gap-4">
  <FaPhone className="text-cyan-400 mt-1 flex-shrink-0" />

  <a
    href="tel:+919021184002"
    className="text-slate-300 hover:text-cyan-400 transition"
  >
    +91 90211 84002
  </a>
</div>

<div className="flex gap-4">
  <FaMap className="text-cyan-400 mt-1 flex-shrink-0" />

  <a
    href="https://maps.google.com/?q=Office+No.+301,+3rd+Floor,+Xion+Mall,+near+D-Mart,+Hinjewadi,+Pune,+Maharashtra+411057"
    target="_blank"
    rel="noopener noreferrer"
    className="text-slate-300 hover:text-cyan-400 transition leading-7"
  >
    Office No. 301, 3rd Floor, Xion Mall,<br />
    Near D-Mart, Hinjewadi,<br />
    Pune, Maharashtra 411057
  </a>
</div>
            </div>
          </div>
        </div>
        <div className="mt-16 border-t border-slate-800 pt-8 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">

          <p className="text-slate-500 text-sm">
            © 2026 SoftTechCloud Technologies Pvt. Ltd.
            All Rights Reserved.
          </p>

          <div className="flex gap-8">

            <a
              href="#"
              className="text-slate-500 hover:text-cyan-400"
            >
              Privacy Policy
            </a>

            <a
              href="#"
              className="text-slate-500 hover:text-cyan-400"
            >
              Terms & Conditions
            </a>

          </div>

        </div>

      </div>

    </footer>
  );
}