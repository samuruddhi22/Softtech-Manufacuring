import {
  Plus,
  Minus,
  Sparkles,
  ArrowRight,
} from "lucide-react";

import { useState } from "react";
const faqs = [
  {
    question: "Can AI really help manufacturing businesses?",
    answer:
      "Yes. AI can help manufacturers automate customer responses, qualify leads, generate insights, improve forecasting, reduce repetitive work, and make faster business decisions.",
  },

  {
    question: "Do I need custom software?",
    answer:
      "Not always. We first understand your business process and recommend the right solution. It could be automation, CRM, integration, or a completely custom system.",
  },

  {
    question: "Can you integrate with our ERP?",
    answer:
      "Yes. We help connect existing ERP systems with CRM, dashboards, automation tools, and other digital platforms to create a connected ecosystem.",
  },

  {
    question: "Do you work with SMEs?",
    answer:
      "Yes. We work with growing manufacturing businesses and create solutions that match their current needs, budget, and growth goals.",
  },

  {
    question: "How long does implementation take?",
    answer:
      "The timeline depends on project complexity. Simple automation can be implemented quickly, while enterprise solutions require detailed planning and phased development.",
  },

  {
    question: "Do you provide support after launch?",
    answer:
      "Yes. We provide ongoing support, improvements, monitoring, and maintenance to ensure your systems continue performing effectively.",
  },
];

export default function FAQ(){


const [open,setOpen]=useState(null);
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
<div
className="
absolute
right-0
top-20
h-[400px]
w-[400px]
rounded-full
bg-cyan-500/10
blur-3xl
"
/>



<div className="relative max-w-5xl mx-auto">
<div
className="
text-center
mb-16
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

Frequently Asked Questions

</div>
<h2
className="
mt-8
text-4xl
md:text-6xl
font-black
"
>


Questions?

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
We Have Answers.
</span>
</h2>
<p
className="
mt-5
text-slate-300
text-lg
"
>

Everything you need to know before starting your digital transformation journey.

</p>


</div>
<div
className="
space-y-5
"
>


{faqs.map((faq,index)=>{


const active = open === index;


return (

<div
key={index}
className={`
rounded-2xl
border
transition-all
duration-300
overflow-hidden
${
active
?
"border-cyan-400/50 bg-cyan-500/10"
:
"border-slate-700 bg-slate-900/60"
}
`}
>
<button
onClick={()=>setOpen(active ? null:index)}
className="
w-full
flex
items-center
justify-between
gap-5
p-6
text-left
"
>


<h3
className="
text-lg
md:text-xl
font-semibold
"
>

{faq.question}

</h3>
<div
className="
h-9
w-9
rounded-full
bg-cyan-500/10
flex
items-center
justify-center
text-cyan-400
"
>
{
active
?
<Minus size={20}/>
:
<Plus size={20}/>
}


</div>
</button>
<div
className={`
grid
transition-all
duration-300
${
active
?
"grid-rows-[1fr] opacity-100"
:
"grid-rows-[0fr] opacity-0"
}
`}
>


<div className="overflow-hidden">
<p
className="
px-6
pb-6
text-slate-300
leading-7
"
>

{faq.answer}

</p>
</div>
</div>

</div>
)

})}
</div>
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
md:text-4xl
font-black
"
>

Still Have Questions?

</h3>
<p
className="
mt-4
text-slate-300
text-lg
"
>

Talk with our experts and discover the right digital solution for your manufacturing business.

</p>
<button
className="
group
mt-8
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
Talk To Our Experts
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