const categories = [
  "গেম ডেভেলপমেন্ট",
  "থ্রিডি মডেলিং",
  "ভিএফএক্স",
  "মোশন ডিজাইন",
  "ইউআই/ইউএক্স",
  "ডিজিটাল ইলাস্ট্রেশন",
  "অ্যানিমেশন",
  "সিনেমাটোগ্রাফি",
  "কনসেপ্ট আর্ট",
  "ভিডিও এডিটিং",
];

export default function MarqueeTicker() {
  const items = [...categories, ...categories]; // doubled for seamless loop

  return (
    <div className="relative bg-[#0D0F14] py-5 border-y border-white/[0.05] overflow-hidden marquee-container">
      {/* Left fade */}
      <div className="absolute left-0 top-0 bottom-0 w-20 z-10 bg-gradient-to-r from-[#0D0F14] to-transparent pointer-events-none" />
      {/* Right fade */}
      <div className="absolute right-0 top-0 bottom-0 w-20 z-10 bg-gradient-to-l from-[#0D0F14] to-transparent pointer-events-none" />

      <div className="flex items-center marquee-track whitespace-nowrap">
        {items.map((cat, i) => (
          <span key={i} className="inline-flex items-center gap-4 px-3">
            <span className="bengali-body text-sm font-medium text-white/60 hover:text-white transition-colors cursor-default">
              {cat}
            </span>
            <span className="text-[#00E5FF] text-lg opacity-50">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}
