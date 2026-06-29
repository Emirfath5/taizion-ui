export function Skeleton({

width="100%",

height=20,

radius=12

}){

return(

<div

style={

{

width,

height,

borderRadius:radius,

background:

"linear-gradient(90deg,#18181b,#27272a,#18181b)",

backgroundSize:"200%",

animation:"taizion-shimmer 1.8s infinite"

}

}

/>

);

}