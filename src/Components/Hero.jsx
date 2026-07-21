import { ArrowRight, CheckCircle2, Cpu, Bot, Database } from "lucide-react";
const benefits = [
  "Generate More Qualified Enquiries",
  "Automate Manual Processes",
  "Improve Sales Efficiency",
  "Future-Proof Your Manufacturing Business",
];
const services = [
  {
    icon: Bot,
    title: "AI Assistants",
    desc: "24/7 Lead Qualification",
  },
  {
    icon: Database,
    title: "Manufacturing CRM",
    desc: "Manage Every Customer",
  },
  {
    icon: Cpu,
    title: "Workflow Automation",
    desc: "Reduce Manual Work",
  },
];
export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-950 via-[#0F172A] to-[#162536] flex items-center"
    >
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&w=1800&q=80"
          alt="Manufacturing Factory"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#0F172A]/90"></div>
      </div>
      <div className="absolute -top-20 right-0 h-[500px] w-[500px] rounded-full bg-cyan-500/10 blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 py-32">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
        
          <div>
            <span className="inline-flex items-center rounded-full border border-cyan-500/30 bg-cyan-500/10 px-5 py-2 text-sm font-medium text-cyan-300 backdrop-blur-sm">
              AI • CRM • Automation • Manufacturing
            </span>

            <h1 className="mt-8 text-5xl md:text-6xl font-black leading-tight text-white">
              Future-Ready
              <span className="block bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Manufacturing Starts Here.
              </span>
            </h1>

            <p className="mt-8 text-lg leading-8 text-slate-300 max-w-xl">
              Transform your manufacturing business with AI-powered automation,
              CRM, custom software and intelligent workflows that increase
              productivity and generate more qualified enquiries.
            </p>

            {/* Benefits */}
            <div className="mt-10 grid sm:grid-cols-2 gap-4">
              {benefits.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-xl border border-slate-700 bg-slate-900/70 backdrop-blur-sm px-5 py-4 hover:border-cyan-500 transition-all duration-300"
                >
                  <CheckCircle2 size={20} className="text-cyan-400" />

                  <span className="text-slate-200 text-sm">{item}</span>
                </div>
              ))}
            </div>

            {/* Buttons */}
            <div className="mt-10 flex flex-col sm:flex-row gap-5">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 px-7 py-4 font-semibold text-white shadow-lg shadow-cyan-500/30 transition duration-300 hover:scale-105 hover:shadow-cyan-500/50"
              >
                Book Free Consultation
                <ArrowRight size={18} />
              </a>

              <a
                href="#services"
                className="inline-flex items-center justify-center rounded-lg border border-cyan-500 px-7 py-4 text-cyan-400 transition duration-300 hover:bg-cyan-500 hover:text-white"
              >
                Explore Solutions
              </a>
            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div className="relative">
            <div className="overflow-hidden rounded-2xl border border-slate-700 bg-slate-900/80 backdrop-blur-xl shadow-2xl">
              {/* Header */}
              <div className="bg-gradient-to-r from-cyan-500 to-blue-600 px-8 py-6">
                <h2 className="text-2xl font-bold text-white">
                  Smart Manufacturing Solutions
                </h2>

                <p className="mt-2 text-cyan-100">
                  Everything your factory needs to grow digitally.
                </p>
              </div>

              {/* Services */}
              <div className="p-8 space-y-5">
                {services.map((service) => {
                  const Icon = service.icon;

                  return (
                    <div
                      key={service.title}
                      className="flex items-start gap-5 rounded-xl border border-slate-700 bg-[#0F172A] p-5 transition-all duration-300 hover:border-cyan-500 hover:-translate-y-1"
                    >
                      <div className="rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 p-3 shadow-lg shadow-cyan-500/20">
                        <Icon className="text-white" size={24} />
                      </div>

                      <div>
                        <h3 className="text-lg font-semibold text-white">
                          {service.title}
                        </h3>

                        <p className="mt-1 text-slate-400">
                          {service.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>            {/* STATS */}
            <div className="mt-8 grid grid-cols-3 gap-4">
              <div className="rounded-xl border border-slate-700 bg-slate-900/80 backdrop-blur-md p-5 text-center transition-all duration-300 hover:border-cyan-500 hover:-translate-y-1">
                <h3 className="text-3xl font-black text-cyan-400">
                  40%
                </h3>

                <p className="mt-2 text-sm text-slate-400">
                  Faster Operations
                </p>
              </div>

              <div className="rounded-xl border border-slate-700 bg-slate-900/80 backdrop-blur-md p-5 text-center transition-all duration-300 hover:border-cyan-500 hover:-translate-y-1">
                <h3 className="text-3xl font-black text-cyan-400">
                  24/7
                </h3>

                <p className="mt-2 text-sm text-slate-400">
                  AI Support
                </p>
              </div>

              <div className="rounded-xl border border-slate-700 bg-slate-900/80 backdrop-blur-md p-5 text-center transition-all duration-300 hover:border-cyan-500 hover:-translate-y-1">
                <h3 className="text-3xl font-black text-cyan-400">
                  3X
                </h3>

                <p className="mt-2 text-sm text-slate-400">
                  Growth Potential
                </p>
              </div>
            </div>

            {/* CTA */}
            <div className="mt-8 overflow-hidden rounded-2xl bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 p-8 shadow-2xl shadow-cyan-500/30">
              <h3 className="text-2xl font-bold text-white">
                Ready to Digitally Transform Your Factory?
              </h3>

              <p className="mt-3 text-cyan-100">
                Start building a smarter, automated manufacturing ecosystem.
              </p>

              <button className="mt-6 rounded-lg bg-white px-6 py-3 font-semibold text-cyan-700 transition duration-300 hover:bg-slate-100 hover:scale-105">
                Start Your Digital Journey
              </button>
            </div>

            {/* Floating Badge */}
            <div className="absolute -right-6 -top-6 hidden lg:flex items-center gap-3 rounded-full border border-cyan-500/30 bg-slate-900/90 backdrop-blur-md px-6 py-4 shadow-xl">
              <div className="h-3 w-3 rounded-full bg-cyan-400 animate-pulse"></div>

              <span className="text-sm font-medium text-white">
                Digital Transformation Active
              </span>
      </div>
          </div>
    </div>
      </div>
    </section>
  );
}