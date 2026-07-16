const items = [
  "Experienced Drivers",
  "Modern Fleet",
  "Customer Satisfaction",
  "Experienced Drivers",
  "Modern Fleet",
  "Customer Satisfaction",
];

export default function ServiceMarquee() {
  return (
    <section id="operations" className="overflow-hidden border-y border-white/10 bg-[#253039] py-4">
      <div className="animate-[ticker_28s_linear_infinite] flex w-max gap-10 px-6">
        {[...items, ...items, ...items].map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="whitespace-nowrap font-serif text-2xl font-semibold text-[#f4f0e8]/85 after:ml-6 after:text-[#d4a76a] after:content-['*'] md:text-4xl"
          >
            {item}
          </span>
        ))}
      </div>
    </section>
  );
}
