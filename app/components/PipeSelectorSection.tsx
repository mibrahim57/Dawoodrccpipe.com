import PipeSelector from "./PipeSelector";

export default function PipeSelectorSection({
  defaultApplication,
  defaultSize,
  title = "Find the Right Pipe in 10 Seconds"
}: {
  defaultApplication?: string;
  defaultSize?: number;
  title?: string;
}) {
  return (
    <section
      id="pipe-selector"
      aria-labelledby="pipe-selector-title"
      className="scroll-mt-24 border-y border-line bg-white py-16 sm:py-20"
    >
      <div className="wrap">
        <p className="eyebrow">Quick Pipe Selector</p>
        <h2 id="pipe-selector-title" className="section-title">
          {title}
        </h2>
        <p className="lead">
          Choose your application and diameter, we&apos;ll recommend the right ASTM C-76 class, wall and joint.
        </p>
        <div className="mt-10">
          <PipeSelector defaultApplication={defaultApplication} defaultSize={defaultSize} />
        </div>
      </div>
    </section>
  );
}
