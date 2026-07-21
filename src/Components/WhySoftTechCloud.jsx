import {
  Megaphone,
  Bot,
  Database,
  Workflow,
  Code2,
  Building2,
  ArrowRight,
  Sparkles,
  CheckCircle2,
} from "lucide-react";


const capabilities = [
  {
    icon: Megaphone,
    title: "Marketing",
    desc: "Generate qualified manufacturing enquiries.",
  },
  {
    icon: Bot,
    title: "AI Solutions",
    desc: "Build intelligent systems that work 24/7.",
  },
  {
    icon: Database,
    title: "CRM",
    desc: "Track customers and sales opportunities.",
  },
  {
    icon: Workflow,
    title: "Automation",
    desc: "Remove repetitive business processes.",
  },
  {
    icon: Code2,
    title: "Software",
    desc: "Custom applications built for your needs.",
  },
  {
    icon: Building2,
    title: "Enterprise Solutions",
    desc: "Scalable systems for growing businesses.",
  },
];



const differences = [
  "Most agencies only market.",
  "Most software companies only develop.",
  "Most consultants only advise.",
];



export default function WhySoftTechCloud(){


return (

<section
className="
relative
overflow-hidden
bg-gradient-to-br
from-[#08131D]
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
top-0
left-1/2
-translate-x-1/2
h-[500px]
w-[500px]
rounded-full
bg-cyan-500/10
blur-3xl
"
/>



<div className="relative max-w-7xl mx-auto">



{/* HEADER */}


<div
className="
text-center
mb-20
"
>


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

Why SoftTechCloud?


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

One Partner.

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

Complete Business Growth.

</span>

</h2>




<p
className="
mt-6
text-lg
text-slate-300
max-w-3xl
mx-auto
"
>

Instead of managing multiple vendors, build one connected growth ecosystem with SoftTechCloud.

</p>



</div>








{/* DIFFERENCE */}


<div
className="
grid
md:grid-cols-3
gap-6
mb-20
"
>


{differences.map((item,index)=>(


<div
key={index}
className="
rounded-2xl
border
border-slate-700
bg-slate-900/60
p-6
text-center
"
>


<CheckCircle2
className="
mx-auto
mb-4
text-cyan-400
"
size={32}
/>


<p
className="
text-slate-300
"
>

{item}

</p>


</div>


))}


</div>








{/* CONNECTED ECOSYSTEM */}



<h3
className="
text-center
text-3xl
md:text-4xl
font-black
mb-12
"
>

We Connect Everything

</h3>





<div
className="
grid
md:grid-cols-2
lg:grid-cols-3
gap-6
"
>


{capabilities.map((item,index)=>{


const Icon=item.icon;


return (

<div
key={index}
className="
group
rounded-3xl
border
border-slate-700
bg-slate-900/60
p-7
transition-all
duration-500
hover:-translate-y-2
hover:border-cyan-400/50
hover:shadow-xl
hover:shadow-cyan-500/10
"
>


<div
className="
h-14
w-14
rounded-2xl
bg-gradient-to-br
from-cyan-400
to-blue-600
flex
items-center
justify-center
shadow-lg
shadow-cyan-500/30
group-hover:scale-110
transition
"
>


<Icon size={28}/>


</div>




<h4
className="
mt-6
text-xl
font-bold
"
>

{item.title}

</h4>



<p
className="
mt-3
text-slate-400
"
>

{item.desc}

</p>


</div>


)


})}



</div>







{/* FINAL MESSAGE */}


<div
className="
mt-20
rounded-3xl
border
border-cyan-500/20
bg-gradient-to-r
from-cyan-500/10
to-blue-500/10
p-10
text-center
"
>


<h3
className="
text-3xl
md:text-5xl
font-black
"
>

Helping Manufacturing Businesses

<span
className="
block
text-cyan-400
"
>

Build Systems That Grow

</span>


</h3>


</div>

<div
className="
mt-14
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


Let's Grow Together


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