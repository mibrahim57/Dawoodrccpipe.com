import { APPLICATIONS, CLASSES, SIZES, PIPE_LENGTH_FT } from "../data/pipes";
import { Icon } from "./Icons";

export default function Products() {
  return (
    <section id="products" aria-labelledby="products-title" className="bg-cream py-16 sm:py-20 lg:py-24">
      <div className="wrap">
        <p className="eyebrow">Our Products</p>
        <h2 id="products-title" className="section-title">
          ASTM C-76 RCC Pipes, 12&quot; to 48&quot;
        </h2>
        <p className="lead">
          Reinforced cement concrete pipes in Class II, III and IV, manufactured in Karachi for drainage,
          sewerage, culverts and utility works.
        </p>

        {/* 5a. Applications */}
        <h3 id="applications" className="sub-heading scroll-mt-24">
          Where Our Pipes Are Used
        </h3>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-[18px]">
          {APPLICATIONS.map((a) => (
            <li key={a.title} className="flex gap-4 rounded-xl border border-line bg-white p-5 sm:p-6">
              <span className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-[10px] border border-gold-edge bg-gold-tint text-gold-text">
                <Icon name={a.icon} size={24} />
              </span>
              <div>
                <h4 className="text-lg font-bold text-ink">{a.title}</h4>
                <p className="mt-1 text-[14.5px] leading-normal text-muted">{a.text}</p>
                <p className="mt-2.5 flex flex-wrap gap-2">
                  <span className="tag-pill">{a.classes}</span>
                  <span className="tag-pill">{a.range}</span>
                </p>
              </div>
            </li>
          ))}
        </ul>

        {/* 5b. Classes */}
        <h3 className="sub-heading">ASTM C-76 Pipe Classes</h3>
        <div className="grid gap-5 md:grid-cols-3 lg:gap-[22px]">
          {CLASSES.map((c) => {
            const specs = [
              { k: "D-Load", v: c.dLoad },
              { k: "Wall", v: `Type ${c.wall}` },
              { k: "Method", v: c.methodShort },
              { k: "Length", v: `${PIPE_LENGTH_FT} ft` },
              { k: "Sizes", v: '12" – 48"' },
              { k: "Joint", v: "S&S / T&G" }
            ];
            return (
              <article
                key={c.id}
                id={`class-${c.id.toLowerCase()}`}
                className="scroll-mt-24 overflow-hidden rounded-[14px] border border-[#E9E3D6] bg-white"
              >
                <div className="border-b-[3px] border-gold bg-[linear-gradient(135deg,#F6EFE1,#ECE3D1)] p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-text">
                    ASTM C-76 · Wall {c.wall}
                  </p>
                  <h4 className="mt-1.5 font-serif text-[2.1rem] font-bold leading-none text-ink">{c.name}</h4>
                  <p className="mt-3 text-[14.5px] leading-normal text-[#555]">{c.description}</p>
                </div>
                <dl className="grid grid-cols-2">
                  {specs.map((s, i) => (
                    <div
                      key={s.k}
                      className={`border-[#EEE] px-5 py-4 ${i % 2 === 0 ? "border-r" : ""} ${
                        i >= 2 ? "border-t" : ""
                      }`}
                    >
                      <dt className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#888]">{s.k}</dt>
                      <dd className="mt-0.5 text-[15px] font-bold text-ink">{s.v}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            );
          })}
        </div>

        {/* 5c. Size chart */}
        <h3 id="size-chart" className="sub-heading scroll-mt-24">
          Size &amp; Wall Thickness Chart
        </h3>
        <div
          className="overflow-x-auto rounded-xl border border-[#E9E3D6] bg-white"
          role="region"
          aria-label="Size and wall thickness chart"
          tabIndex={0}
        >
          <table className="w-full min-w-[720px] border-collapse text-left text-[15px]">
            <caption className="sr-only">
              ASTM C-76 RCC pipe diameters with Wall A, Wall B and Wall C thickness and joint type
            </caption>
            <thead>
              <tr className="border-b-2 border-gold bg-[#F1EAD9] text-ink">
                <th scope="col" className="px-5 py-3.5 font-semibold">Diameter</th>
                <th scope="col" className="px-5 py-3.5 font-semibold">Wall A</th>
                <th scope="col" className="px-5 py-3.5 font-semibold">
                  Wall B <span className="text-gold-text">(standard for Class II / III)</span>
                </th>
                <th scope="col" className="px-5 py-3.5 font-semibold">
                  Wall C <span className="text-gold-text">(standard for Class IV)</span>
                </th>
                <th scope="col" className="px-5 py-3.5 font-semibold">Joint</th>
              </tr>
            </thead>
            <tbody>
              {SIZES.map((s) => (
                <tr key={s.in} className="border-t border-[#EEE] odd:bg-[#FBF8F2]">
                  <th scope="row" className="whitespace-nowrap px-5 py-3 font-normal">
                    <b>{s.in}&quot;</b> ({s.mm} mm)
                  </th>
                  <td className="whitespace-nowrap px-5 py-3">{s.wallA}</td>
                  <td className="whitespace-nowrap px-5 py-3">{s.wallB}</td>
                  <td className="whitespace-nowrap px-5 py-3">{s.wallC}</td>
                  <td className="whitespace-nowrap px-5 py-3">{s.joint}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3.5 text-sm text-muted">
          Wall thickness as per ASTM C-76. Class II / III normally supplied in Wall B and Class IV in Wall C;
          Wall A and other combinations on request. Also to AASHTO M-170.
        </p>
      </div>
    </section>
  );
}
