export function FixSteps({ steps = [], title = "Fix Steps" }) {
  return (
    <section>
      <h3 className="mb-3 text-lg font-black text-white">{title}</h3>

      <ol className="space-y-3 pl-5 text-zinc-300">
        {steps.map((step, index) => (
          <li key={index} className="list-decimal leading-7">
            {step}
          </li>
        ))}
      </ol>
    </section>
  );
}