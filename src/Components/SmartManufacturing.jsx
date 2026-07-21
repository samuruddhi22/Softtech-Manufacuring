import {
  Search,
  Globe,
  Bot,
  Database,
  Bell,
  FileText,
  RefreshCw,
  LayoutDashboard,
  CheckCircle2,
  ArrowRight,
  Sparkles,
} from "lucide-react";


const steps = [
  {
    icon: Search,
    title: "Customer searches for your products",
    desc: "Your digital presence attracts the right buyers.",
  },
  {
    icon: Globe,
    title: "Finds your company on Google",
    desc: "SEO and digital platforms bring qualified enquiries.",
  },
  {
    icon: Bot,
    title: "AI assistant answers instantly",
    desc: "Customers get instant responses 24/7.",
  },
  {
    icon: Database,
    title: "Lead captured in CRM",
    desc: "Every enquiry is stored and organized automatically.",
  },
  {
    icon: Bell,
    title: "Sales team gets notified",
    desc: "Your team receives real-time lead alerts.",
  },
  {
    icon: FileText,
    title: "Quotation workflow begins",
    desc: "Generate faster and accurate quotations.",
  },
  {
    icon: RefreshCw,
    title: "Automated follow-ups",
    desc: "Never lose opportunities due to delays.",
  },
  {
    icon: LayoutDashboard,
    title: "Management dashboard updates",
    desc: "Track growth with live business insights.",
  },
];


const benefits = [
  "No Missed Leads",
  "No Manual Tracking",
  "No Guesswork",
];


function SmartManufacturing() {

return (

<section
className="
relative
overflow-hidden
bg-gradient-to-br
from-slate-950
via-[#101C26]
to-[#162536]
text-white
py-28
px-6
"
>


{/* Glow */}

<div
className="
absolute
right-0
top-20
h-[450px]
w-[450px]
rounded-full
bg-cyan-500/10
blur-3xl
"
/>


<div
className="
absolute
left-0
bottom-0
h-[350px]
w-[350px]
rounded-full
bg-blue-500/10
blur-3xl
"
/>



<div className="relative max-w-7xl mx-auto">



{/* HEADER */}

<div className="text-center mb-20">


<div
className="
inline-flex
items-center
gap-2
rounded-full
border
border-cyan-500/30
bg-cyan-500/10
px-5
py-2
text-cyan-300
"
>

<Sparkles size={18}/>

AI Powered Manufacturing Workflow

</div>



<h2
className="
mt-8
text-4xl
md:text-6xl
font-black
leading-tight
"
>

Imagine A

<span
className="
block
bg-gradient-to-r
from-cyan-400
to-blue-500
bg-clip-text
text-transparent
"
>
Smarter Manufacturing Business
</span>

</h2>



<p
className="
max-w-3xl
mx-auto
mt-6
text-lg
text-slate-300
"
>

Every enquiry.
Every process.
Every decision.

Connected through intelligent automation.

</p>


</div>





{/* FLOW */}


<div
className="
relative
max-w-4xl
mx-auto
"
>


<div
className="
absolute
left-8
top-0
h-full
w-[3px]
bg-gradient-to-b
from-cyan-500
to-blue-600
hidden
md:block
"
/>



{steps.map((step,index)=>{


const Icon = step.icon;


return (

<div
key={index}
className="
relative
flex
gap-6
mb-10
group
"
>


{/* ICON */}

<div
className="
relative
z-10
h-16
w-16
flex
items-center
justify-center
rounded-2xl
bg-gradient-to-br
from-cyan-400
to-blue-600
shadow-xl
shadow-cyan-500/30
transition
duration-500
group-hover:scale-110
group-hover:rotate-6
"
>

<Icon size={28}/>


<span
className="
absolute
-negative
top-[-8px]
right-[-8px]
h-7
w-7
rounded-full
bg-slate-900
border
border-cyan-400
text-xs
flex
items-center
justify-center
"
>

{index+1}

</span>


</div>




{/* CARD */}


<div
className="
flex-1
rounded-3xl
border
border-slate-700
bg-slate-900/60
backdrop-blur-xl
p-6
transition-all
duration-500
group-hover:border-cyan-400/50
group-hover:-translate-y-2
group-hover:shadow-xl
group-hover:shadow-cyan-500/10
"
>


<h3
className="
text-xl
font-bold
"
>

{step.title}

</h3>



<p
className="
mt-3
text-slate-400
"
>

{step.desc}

</p>



<div
className="
mt-4
text-sm
text-cyan-400
"
>

Automation Step {index+1}

</div>


</div>


</div>

)

})}



</div>






{/* BENEFITS */}



<div
className="
grid
md:grid-cols-3
gap-6
mt-24
"
>


{benefits.map((item,index)=>(


<div
key={index}
className="
rounded-3xl
border
border-slate-700
bg-slate-900/60
p-8
text-center
transition
duration-300
hover:-translate-y-2
hover:border-cyan-400
"
>


<CheckCircle2
size={40}
className="
mx-auto
mb-5
text-cyan-400
"
/>


<h3
className="
text-xl
font-bold
"
>

{item}

</h3>


</div>


))}


</div>






{/* CTA */}


<div
className="
mt-20
text-center
"
>


<button
className="
group
inline-flex
items-center
gap-3
rounded-xl
bg-gradient-to-r
from-cyan-400
to-blue-500
px-10
py-4
font-bold
text-slate-950
shadow-xl
shadow-cyan-500/30
transition
hover:scale-105
"
>


See Your Digital Transformation

<ArrowRight
className="
transition
group-hover:translate-x-1
"
/>


</button>


</div>



</div>


</section>


);

}


export default SmartManufacturing;