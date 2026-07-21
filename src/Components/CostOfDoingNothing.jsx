import {
  XCircle,
  Brain,
  Cog,
  TrendingUp,
  ArrowRight,
  BarChart3,
  Bot,
  Clock3,
} from "lucide-react";
const losses = [
  {
    title: "Every missed enquiry",
    desc: "Could become your competitor's customer.",
  },
  {
    title: "Every delayed quotation",
    desc: "Could cost you a high-value order.",
  },
  {
    title: "Every manual process",
    desc: "Reduces productivity and increases errors.",
  },
  {
    title: "Every disconnected system",
    desc: "Makes scaling slower and more expensive.",
  },
];

const competitors = [
  {
    icon: Brain,
    text: "Adopting AI-powered decision making",
  },
  {
    icon: Cog,
    text: "Automating repetitive workflows",
  },
  {
    icon: TrendingUp,
    text: "Growing faster than traditional manufacturers",
  },
];

const stats = [
  {
    icon: Clock3,
    value: "40%",
    label: "Faster Operations",
  },
  {
    icon: Bot,
    value: "24/7",
    label: "AI Assistance",
  },
  {
    icon: BarChart3,
    value: "3X",
    label: "Growth Potential",
  },
];

export default function CostOfDoingNothing() {
  return (
    <section
      id="cost"
      className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-[#0F172A] to-[#162536] py-28"
    >
  
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1800&q=80"
          alt="Smart Manufacturing"
          className="h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-[#0F172A]/90"></div>
      </div>

      {/* Glow */}
      <div className="absolute -top-20 right-0 h-[500px] w-[500px] rounded-full bg-cyan-500/10 blur-3xl"></div>

      <div className="absolute bottom-0 left-0 h-[350px] w-[350px] rounded-full bg-blue-500/10 blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
        {/* Badge */}
        <span className="inline-flex items-center rounded-full border border-cyan-500/30 bg-cyan-500/10 px-5 py-2 text-sm font-medium text-cyan-300 backdrop-blur-sm">
          Why Digital Transformation Matters
        </span>
        <h2 className="mt-8 text-5xl md:text-6xl font-black leading-tight text-white">
          Every Month You Wait...
          <span className="block bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Your Competitors Move Ahead.
          </span>
        </h2>
        <p className="mt-8 max-w-3xl text-lg leading-8 text-slate-300">
          Digital transformation is no longer optional. While you're delaying,
          competitors are improving efficiency, reducing costs, and winning more
          customers.
        </p>
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {stats.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="rounded-2xl border border-slate-700 bg-slate-900/70 backdrop-blur-md p-6 text-center transition-all duration-300 hover:-translate-y-2 hover:border-cyan-500 hover:shadow-xl hover:shadow-cyan-500/20"
              >
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600">
                  <Icon className="text-white" size={28} />
                </div>

                <h3 className="text-3xl font-black text-cyan-400">
                  {item.value}
                </h3>

                <p className="mt-2 text-slate-400">
                  {item.label}
                </p>
              </div>
            );
          })}
        </div>
        <div className="mt-16 grid gap-10 lg:grid-cols-2">
       
          <div className="rounded-3xl border border-slate-700 bg-slate-900/60 backdrop-blur-xl p-8 shadow-2xl">
            <h3 className="mb-8 text-3xl font-bold text-white">
              Without Digital Transformation
            </h3>

            <div className="space-y-5">
              {losses.map((item) => (
                <div
                  key={item.title}
                  className="flex gap-5 rounded-2xl border border-red-500/20 bg-[#101C26] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-red-400"
                >
                  <div className="rounded-xl bg-red-500/15 p-3">
                    <XCircle
                      className="text-red-400"
                      size={26}
                    />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-white">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-slate-400">
                      {item.desc}
                    </p>      </div>
                </div>
              ))}
            </div>
          </div>          
          <div className="relative rounded-3xl border border-slate-700 bg-slate-900/60 backdrop-blur-xl p-8 shadow-2xl overflow-hidden">
          
            <div className="absolute -top-16 -right-16 h-48 w-48 rounded-full bg-cyan-500/10 blur-3xl"></div>

            <h3 className="relative text-3xl font-bold text-white">
              Meanwhile, Your Competitors...
            </h3>

            <p className="relative mt-3 text-slate-400">
              They're investing in technology while others continue relying on
              outdated systems.
            </p>
            <div className="relative mt-8 space-y-5">
              {competitors.map((item) => {
                const Icon = item.icon;

                return (
                  <div
              key={item.key}
                    className="flex items-center gap-5 rounded-2xl border border-slate-700 bg-[#101C26] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500 hover:shadow-xl hover:shadow-cyan-500/20"
                  >
                    <div className="rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 p-3 shadow-lg shadow-cyan-500/20">
                      <Icon className="text-white" size={26} />
                    </div>
                    <p className="text-lg text-slate-200">
                      {item.text}
                    </p>
                  </div>
                );
              })}
            </div>
            {/* Progress Comparison */}
            <div className="mt-10 rounded-2xl border border-slate-700 bg-[#101C26] p-6">
              <h4 className="text-xl font-semibold text-white">
              Digital Readieness
              </h4>

              <div className="mt-6">
                <div className="mb-2 flex justify-between text-sm text-slate-400">
                  <span>Your Business</span>
                  <span>45%</span>
                </div>

                <div className="h-3 rounded-full bg-slate-700 overflow-hidden">
                  <div className="h-full w-[45%] rounded-full bg-red-500"></div>
                </div>
              </div>
              <div className="mt-6">
                <div className="mb-2 flex justify-between text-sm text-slate-400">
                  <span>Digital Competitors</span>
              <span>92%</span>
                </div>
                <div className="h-3 rounded-full bg-slate-700 overflow-hidden">
           <div className="h-full w-[92%] rounded-full bg-gradient-to-r from-cyan-500 to-blue-600"></div>
                </div>
              </div>
            </div>
            <div className="mt-10 border-t border-slate-700 pt-8">
              <h4 className="text-2xl font-bold text-white leading-snug">
           The question isn't whether manufacturing
                <span className="block bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                  will become digital.
                </span>
              </h4>
              <p className="mt-5 text-slate-300 leading-8">
                The real question is whether you'll
                <span className="font-semibold text-cyan-400">
                  {" "}lead the transformation
                </span>
                {" "}or spend years trying to catch up.
              </p>
              <a
                href="#contact"
                className="mt-8 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-8 py-4 font-semibold text-white shadow-lg shadow-cyan-500/30 transition-all duration-300 hover:scale-105 hover:shadow-cyan-500/50"
              >
                Future-Proof My Business
                <ArrowRight size={20} />
              </a>
            </div>
            <div className="absolute -top-5 -right-5 hidden lg:flex items-center gap-3 rounded-full border border-cyan-500/30 bg-slate-900 px-5 py-3 shadow-xl">
              <div className="h-3 w-3 rounded-full bg-cyan-400 animate-pulse"></div>
   <span className="text-sm font-medium text-white">
                Competitors Are Innovating     </span>
            </div>    </div>
        </div>
      </div>  </section>
  );
}