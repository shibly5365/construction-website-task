const stats = [
  {
    number: "352",
    title: "Projects Completed",
  },
  {
    number: "120",
    title: "Happy Customers",
  },
  {
    number: "35",
    title: "Years Experience",
  },
];

const HeroStats = () => {
  return (
    <div className="w-full">
      <div className="grid grid-cols-3 gap-2">
        {stats.map((item) => (
          <div
            key={item.title}
            className="border border-white/10 bg-white/[.06] px-4 py-4 text-center backdrop-blur-xl"
          >
            <h2 className="font-serif text-3xl font-extrabold text-white">{item.number}+</h2>
            <p className="mt-1 text-[11px] font-semibold uppercase tracking-[.1em] text-white/60">
              {item.title}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HeroStats;
