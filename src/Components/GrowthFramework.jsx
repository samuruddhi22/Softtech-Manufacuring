import {
  Search,
  ShieldCheck,
  Target,
  Bot,
  TrendingUp,
  ArrowRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";


const framework = [
  {
    icon: Search,
    title: "Get Found",
    subtitle: "Generate More Qualified Enquiries",
    services: [
      "Industrial SEO",
      "Google Ads",
      "LinkedIn Marketing",
      "Google Business Profile",
    ],
    result: "More qualified B2B enquiries.",
  },

  {
    icon: ShieldCheck,
    title: "Build Trust",
    subtitle: "Create A Strong Digital Presence",
    services: [
      "Manufacturing Website",
      "Product Catalogue",
      "Landing Pages",
      "Corporate Branding",
    ],
    result: "More credibility. Higher enquiry conversion.",
  },

  {
    icon: Target,
    title: "Convert Every Lead",
    subtitle: "Turn Enquiries Into Customers",
    services: [
      "Manufacturing CRM",
      "Lead Management",
      "WhatsApp Automation",
      "Sales Pipeline",
      "Follow-up Automation",
    ],
    result: "No missed opportunities.",
  },

  {
    icon: Bot,
    title: "Automate Your Business",
    subtitle: "Reduce Manual Operations",
    services: [
      "AI Chatbots",
      "AI Sales Assistant",
      "Workflow Automation",
      "Document Automation",
      "AI Reporting",
    ],
    result: "Less manual work. Higher productivity.",
  },

  {
    icon: TrendingUp,
    title: "Scale Operations",
    subtitle: "Build Future Ready Systems",
    services: [
      "Custom Software",
      "ERP Integration",
      "Production Dashboard",
      "Inventory Management",
      "Business Intelligence",
    ],
    result: "Smarter decisions. Faster growth.",
  },
];



export default function GrowthFramework() {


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
right-0
top-10
h-[450px]
w-[450px]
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

Our Growth Framework

</div>



<h2
className="
mt-8
text-4xl
md:text-6xl
font-black
"
>

Everything Works Better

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

When It's Connected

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

Instead of buying separate services...

Build one connected growth ecosystem that helps your manufacturing business grow.

</p>


</div>







{/* FRAMEWORK */}

<div
className="
grid
lg:grid-cols-5
gap-6
"
>


{framework.map((item,index)=>{


const Icon=item.icon;


return (

<div
key={index}
className="
relative
group
rounded-3xl
border
border-slate-700
bg-slate-900/60
backdrop-blur-xl
p-6
transition-all
duration-500
hover:-translate-y-3
hover:border-cyan-400/50
hover:shadow-xl
hover:shadow-cyan-500/10
"
>



{/* Number */}

<div
className="
absolute
top-5
right-5
h-8
w-8
rounded-full
bg-cyan-500/10
text-cyan-400
flex
items-center
justify-center
font-bold
"
>

{index+1}

</div>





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





<h3
className="
mt-6
text-2xl
font-bold
"
>

{item.title}

</h3>



<p
className="
mt-2
text-sm
text-cyan-400
"
>

{item.subtitle}

</p>





<ul
className="
mt-6
space-y-3
"
>


{item.services.map((service)=>(


<li
key={service}
className="
flex
items-center
gap-2
text-sm
text-slate-300
"
>

<CheckCircle2
size={16}
className="text-cyan-400"
/>

{service}

</li>


))}


</ul>





<div
className="
mt-6
rounded-xl
bg-cyan-500/10
border
border-cyan-500/20
p-4
text-sm
text-cyan-300
"
>

<strong>
Result:
</strong>

<br/>

{item.result}

</div>




</div>


)

})}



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

Build My Growth System


<ArrowRight
className="
group-hover:translate-x-1
transition
"
/>


</button>


</div>




</div>


</section>

);

}