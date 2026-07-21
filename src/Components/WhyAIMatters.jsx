import {
  Bot,
  FileText,
  MessageSquare,
  BarChart3,
  Factory,
  TrendingUp,
  ClipboardCheck,
  ArrowRight,
  Sparkles,
} from "lucide-react";


const aiBenefits = [
  {
    icon: FileText,
    title: "Generate Quotations Faster",
    desc: "Create accurate quotations quickly with AI assistance.",
  },
  {
    icon: MessageSquare,
    title: "Instant Customer Responses",
    desc: "AI assistants answer customer queries 24/7.",
  },
  {
    icon: Factory,
    title: "Reduce Repetitive Work",
    desc: "Automate daily manufacturing tasks.",
  },
  {
    icon: TrendingUp,
    title: "Improve Forecasting",
    desc: "Predict trends using intelligent data analysis.",
  },
  {
    icon: BarChart3,
    title: "Analyze Production Data",
    desc: "Convert business data into actionable insights.",
  },
  {
    icon: ClipboardCheck,
    title: "Automate Documentation",
    desc: "Reduce paperwork and manual processes.",
  },
];



export default function WhyAIMatters() {


  const scrollToAI = () => {

    const section = document.getElementById("ai");

    if(section){
      section.scrollIntoView({
        behavior:"smooth"
      });
    }

  };


return (

<section
id="ai"
className="
relative
overflow-hidden
bg-[#0B1722]
py-28
px-6
text-white
scroll-mt-24
"
>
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

AI For Manufacturing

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

AI Is No Longer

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

Optional

</span>

</h2>
<p
className="
mt-6
max-w-3xl
mx-auto
text-lg
text-slate-300
"
>

Manufacturing companies around the world are already using AI to work faster,
smarter, and more efficiently.

</p>
</div>
<div
className="
flex
justify-center
mb-20
"
>


<div
className="
relative
h-40
w-40
rounded-full
bg-gradient-to-br
from-cyan-400
to-blue-600
flex
items-center
justify-center
shadow-2xl
shadow-cyan-500/40
animate-pulse
"
>


<Bot size={70}/>


<div
className="
absolute
inset-[-15px]
rounded-full
border
border-cyan-400/30
"
/>
</div>
</div>
<div
className="
grid
md:grid-cols-2
lg:grid-cols-3
gap-6
"
>
{
aiBenefits.map((item,index)=>{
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
backdrop-blur-xl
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
bg-cyan-500/10
flex
items-center
justify-center
text-cyan-400
group-hover:bg-cyan-500/20
transition
"
>

<Icon size={28}/>

</div>





<h3
className="
mt-6
text-xl
font-bold
"
>

{item.title}

</h3>





<p
className="
mt-3
text-slate-400
leading-7
"
>

{item.desc}

</p>



</div>


)


})
}



</div>









{/* MESSAGE */}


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

The Companies Adopting AI Today...

<span
className="
block
text-cyan-400
"
>

Will Outperform Tomorrow

</span>

</h3>





<p
className="
mt-5
text-slate-300
text-lg
"
>

The future of manufacturing belongs to companies that combine human expertise with artificial intelligence.

</p>


</div>








{/* CTA */}


<div
className="
text-center
mt-14
"
>


<button
onClick={scrollToAI}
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

Explore AI For Manufacturing


<ArrowRight
size={20}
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