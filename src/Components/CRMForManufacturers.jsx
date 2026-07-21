import {
  XCircle,
  CheckCircle2,
  Users,
  Bell,
  BarChart3,
  Target,
  ArrowRight,
  Sparkles,
} from "lucide-react";


const problems = [
  "Lost enquiries",
  "Forgotten follow-ups",
  "Scattered customer data",
  "No sales visibility",
];


const solutions = [
  {
    icon: Target,
    title: "Every Lead Tracked",
    desc: "Capture and manage every enquiry from one place.",
  },
  {
    icon: Bell,
    title: "Automatic Reminders",
    desc: "Never miss a follow-up opportunity.",
  },
  {
    icon: BarChart3,
    title: "Sales Dashboards",
    desc: "Monitor performance with real-time insights.",
  },
  {
    icon: Users,
    title: "Better Relationships",
    desc: "Build stronger customer connections.",
  },
];



export default function CRMForManufacturers(){


return (

<section
className="
relative
overflow-hidden
bg-gradient-to-br
from-slate-950
via-[#101C26]
to-[#162536]
py-28
px-6
text-white
"
>


{/* Glow */}

<div
className="
absolute
left-0
top-20
h-[400px]
w-[400px]
rounded-full
bg-red-500/10
blur-3xl
"
/>


<div
className="
absolute
right-0
bottom-0
h-[400px]
w-[400px]
rounded-full
bg-cyan-500/10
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

Manufacturing CRM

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

Every Enquiry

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

Is Worth Money

</span>

</h2>



<p
className="
mt-6
text-lg
text-slate-300
"
>

Don't let valuable manufacturing enquiries disappear.
Capture, track, and convert every opportunity.

</p>


</div>








{/* COMPARISON */}


<div
className="
grid
lg:grid-cols-[1fr_auto_1fr]
gap-8
items-center
"
>
<div
className="rounded-3xl border border-red-500/20 bg-red-500/5 p-8"
>
<div
className="
flex
items-center
gap-3
mb-8
"
>
<div
className="
h-12
w-12
rounded-xl
bg-red-500/10
flex
items-center
justify-center
"
>
<XCircle
className="text-red-400"
/>
</div>
<h3
className="
text-3xl
font-bold
"
>
Without CRM
</h3>
</div>
<div className="space-y-5">
{problems.map((item)=>(


<div
key={item}
className="
flex
items-center
gap-4
rounded-xl
border
border-red-500/20
bg-slate-900/50
p-5
"
>


<XCircle
className="text-red-400"
/>


<span
className="
text-slate-300
"
>
{item}
</span>
</div>
))}
</div>
</div>
<div
className="
hidden
lg:flex
flex-col
items-center
"
>
<div
className="
rounded-full
bg-gradient-to-r
from-cyan-400
to-blue-600
p-5
shadow-xl
shadow-cyan-500/30
"
>
<ArrowRight size={35}/>
</div>
<span
className="
mt-5
text-cyan-400
font-semibold
"
>
CRM Transformation
</span>
</div>
<div
className="
rounded-3xl
border
border-cyan-500/30
bg-cyan-500/5
p-8
"
>


<div
className="
flex
items-center
gap-3
mb-8
"
>


<div
className="
h-12
w-12
rounded-xl
bg-cyan-500/10
flex
items-center
justify-center
"
>
<CheckCircle2
className="text-cyan-400"
/>
</div>
<h3
className="
text-3xl
font-bold
"
>
With CRM
</h3>
</div>
<div
className="
space-y-5
"
>
{solutions.map((item)=>{
const Icon=item.icon;
return (
<div
key={item.title}
className="
group
rounded-xl
border
border-cyan-500/20
bg-slate-900/50
p-5
transition
hover:border-cyan-400
"
>


<div
className="
flex
gap-4
"
>
<Icon
className="
text-cyan-400
"
size={25}
/>
<div>

<h4
className="
font-semibold
"
>

{item.title}

</h4>


<p
className="
text-sm
text-slate-400
mt-1
"
>
{item.desc}
</p>
</div>
</div>
</div>
)
})}
</div>
</div>
</div>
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
Book A CRM Demo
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

