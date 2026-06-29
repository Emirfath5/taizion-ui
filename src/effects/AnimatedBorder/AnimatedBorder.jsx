"use client";

import { motion } from "motion";

export function AnimatedBorder({children}){

return(

<motion.div

animate={{
backgroundPosition:[
"0% 50%",
"100% 50%",
"0% 50%"
]
}}

transition={{
repeat:Infinity,
duration:6
}}

style={{

padding:2,

background:
"linear-gradient(90deg,#2563eb,#9333ea,#2563eb)",

backgroundSize:"200%"

}}

>

<div

style={{

background:"#09090b",

borderRadius:22,

padding:24

}}

>

{children}

</div>

</motion.div>

);

}