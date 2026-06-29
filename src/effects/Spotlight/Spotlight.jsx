"use client";

import { useState } from "react";

export function Spotlight({children}){

const[pos,setPos]=useState({x:0,y:0});

return(

<div

onMouseMove={(e)=>{

const r=e.currentTarget.getBoundingClientRect();

setPos({

x:e.clientX-r.left,

y:e.clientY-r.top

});

}}

style={{

position:"relative",

overflow:"hidden"

}}

>

<div

style={{

position:"absolute",

left:pos.x-120,

top:pos.y-120,

width:240,

height:240,

borderRadius:"50%",

background:

"radial-gradient(circle,rgba(59,130,246,.20),transparent)",

pointerEvents:"none",

transition:"0.1s"

}}

/>

{children}

</div>

);

}