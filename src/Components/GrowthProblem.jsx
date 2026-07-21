import { CheckCircle2, ArrowRight } from "lucide-react";

const problems = [
  "Buyers can't find them online.",
  "Sales enquiries aren't managed properly.",
  "Teams rely on spreadsheets.",
  "Processes are manual.",
  "Departments work in silos.",
  "Decision-making lacks real-time data.",
  "Valuable time is lost on repetitive work.",
  "No centralized customer management.",
];

export default function GrowthProblem() {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-[#0F172A] to-[#162536] py-28"
    >
      {/* Background Glow */}
      <div className="absolute top-0 left-0 h-[450px] w-[450px] rounded-full bg-cyan-500/10 blur-3xl"></div>
      <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-blue-500/10 blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
        {/* Glass Container */}
        <div className="rounded-3xl border border-slate-700 bg-slate-900/40 backdrop-blur-xl p-8 md:p-12 shadow-2xl">
          {/* Badge */}
          <span className="inline-flex items-center rounded-full border border-cyan-500/30 bg-cyan-500/10 px-5 py-2 text-sm font-medium text-cyan-300 backdrop-blur-sm">
            Growth System
          </span>

          {/* Heading */}
          <h2 className="mt-8 text-4xl md:text-5xl font-black leading-tight text-white max-w-5xl">
            Your Business Doesn't Have a Marketing Problem.
            <span className="block bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              It Has a Growth System Problem.
            </span>
          </h2>

          {/* Description */}
          <p className="mt-8 max-w-3xl text-lg leading-8 text-slate-300">
            Most manufacturing businesses don't struggle because of poor
            products. They struggle because their processes, customer
            management, and workflows aren't built for modern growth.
          </p>

          {/* Problems Grid */}
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {problems.map((problem) => (
              <div
                key={problem}
                className="group flex items-start gap-4 rounded-2xl border border-slate-700 bg-slate-900/70 backdrop-blur-md p-6 transition-all duration-300 hover:-translate-y-2 hover:border-cyan-500 hover:shadow-xl hover:shadow-cyan-500/20"
              >
                <div className="rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 p-3 shadow-lg shadow-cyan-500/20">
                  <CheckCircle2 size={22} className="text-white" />
                </div>

                <p className="text-slate-200 leading-7">{problem}</p>
              </div>
            ))}
          </div>

          {/* Bottom Content */}
          <div className="mt-14 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div>
              <h3 className="text-2xl font-bold text-white">
                Technology should remove bottlenecks,
                <span className="block text-cyan-400">
                  not create new ones.
                </span>
              </h3>

              <p className="mt-4 max-w-2xl text-slate-300">
                We help manufacturing businesses simplify operations, automate
                repetitive work, and build digital systems that increase
                productivity, improve customer management, and accelerate
                business growth.
              </p>
            </div>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-8 py-4 font-semibold text-white shadow-lg shadow-cyan-500/30 transition duration-300 hover:scale-105 hover:shadow-cyan-500/50"
            >
              Identify Your Biggest Growth Bottleneck
              <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}