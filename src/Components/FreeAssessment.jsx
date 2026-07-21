import {
  CheckCircle2,
  Search,
  Bot,
  ArrowRight,
  Gift,
} from "lucide-react";
const assessments = [
  "Website Audit",
  "SEO Audit",
  "Competitor Analysis",
  "Lead Generation Review",
  "CRM Assessment",
  "AI Opportunity Assessment",
  "Process Automation Review",
  "Digital Transformation Roadmap",
];
export default function FreeAssessment(){
return (
<section
id="assessment"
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
scroll-mt-24
"
>
<div
className="
absolute
right-0
top-20
h-[500px]
w-[500px]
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
<div
className="
relative
max-w-6xl
mx-auto
"
>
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

<Gift size={18}/>

Limited Free Assessment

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

Know Exactly Where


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

Your Business Stands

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

Before investing in marketing or technology, understand your current digital position and growth opportunities.

</p>
</div>
<div
className="
rounded-3xl
border
border-cyan-500/20
bg-slate-900/70
backdrop-blur-xl
p-8
md:p-12
shadow-2xl
"
>


<div
className="
grid
lg:grid-cols-[1fr_320px]
gap-10
items-center
"
>
<div>
<h3
className="
text-3xl
font-black
mb-8
"
>
Your FREE Assessment Includes

</h3>
<div
className="
grid
md:grid-cols-2
gap-5
"
>


{
assessments.map((item,index)=>(
<div
key={index}
className="
flex
items-center
gap-3
rounded-xl
border
border-slate-700
bg-slate-900/50
p-4
transition
hover:border-cyan-400/50
"
>
<CheckCircle2
size={22}
className="
text-cyan-400
"
/>
<span
className="
text-slate-300
"
>
{item}

</span>


</div>


))
}


</div>


</div>
<div
className="
rounded-3xl
border
border-cyan-500/30
bg-gradient-to-br
from-cyan-500/10
to-blue-500/10
p-8
text-center
"
>
<div
className="
mx-auto
h-16
w-16
rounded-2xl
bg-cyan-500/20
flex
items-center
justify-center
text-cyan-400
mb-6
"
>

<Bot size={35}/>

</div>
<p
className="
text-slate-400
"
>
Assessment Value
</p>
<div
className="
mt-2
text-3xl
font-bold
line-through
text-slate-500
"
>
₹15,000

</div>




<div
className="
mt-3
text-5xl
font-black
text-cyan-400
"
>

FREE

</div>




<p
className="
mt-4
text-sm
text-slate-300
"
>

Limited Time Offer

</p>



</div>



</div>


</div>








{/* ROADMAP */}


<div
className="
mt-16
text-center
"
>


<div
className="
inline-flex
items-center
gap-3
rounded-full
border
border-cyan-500/20
bg-cyan-500/10
px-6
py-3
text-cyan-300
"
>


<Search size={20}/>


Get Your Digital Growth Roadmap


</div>


</div>







{/* CTA */}


<div
className="
mt-10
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
px-12
py-5
font-black
text-slate-950
shadow-xl
shadow-cyan-500/30
transition
hover:scale-105
"
>


Claim My FREE Assessment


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