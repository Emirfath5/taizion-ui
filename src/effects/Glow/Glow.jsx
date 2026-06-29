export function Glow({
  children,
  color="#3b82f6"
}) {

return(

<div
style={{
boxShadow:`0 0 40px ${color}30`
}}
>
{children}

</div>

);

}