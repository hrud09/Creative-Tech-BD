import { useRef } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const instructors = [
  {
    name: "রাহাত হোসেন",
    title: "সিনিয়র গেম ডিজাইনার",
    company: "Ubisoft",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80",
    courses: "৮টি কোর্স",
  },
  {
    name: "নাফিসা ইসলাম",
    title: "লিড ৩ডি আর্টিস্ট",
    company: "ILM",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80",
    courses: "৬টি কোর্স",
  },
  {
    name: "তানভীর আহমেদ",
    title: "ভিএফএক্স সুপারভাইজার",
    company: "Netflix",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&q=80",
    courses: "৫টি কোর্স",
  },
  {
    name: "সাদিয়া রহমান",
    title: "মোশন ডিজাইন ডিরেক্টর",
    company: "Google",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&q=80",
    courses: "৭টি কোর্স",
  },
  {
    name: "আরমান হক",
    title: "কনসেপ্ট আর্টিস্ট",
    company: "EA Games",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&q=80",
    courses: "৪টি কোর্স",
  },
];

export default function InstructorStrip() {
  const headerRef = useRef<HTMLDivElement>(null);
  useScrollReveal(headerRef);

  return (
    <section id="instructors" className="py-28 relative overflow-hidden" style={{ background: "#0a0c10" }}>
      {/* Subtle gradient */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 50% 100%, rgba(155,93,229,0.07) 0%, transparent 60%)" }} />

      <div className="max-w-7xl mx-auto px-6">
        <div ref={headerRef} className="reveal-on-scroll text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4 justify-center">
            <div className="w-8 h-px bg-[#9B5DE5]" />
            <span className="syne-font text-xs text-[#9B5DE5] uppercase tracking-widest">
              Instructors
            </span>
            <div className="w-8 h-px bg-[#9B5DE5]" />
          </div>
          <h2 className="bengali-heading text-5xl text-white mb-4">
            আমাদের শিক্ষকবৃন্দ
          </h2>
          <p className="bengali-body text-white/50 text-lg">
            আন্তর্জাতিক স্টুডিওতে কাজ করা প্রফেশনালদের কাছ থেকে সরাসরি শিখুন
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {instructors.map((inst, i) => (
            <InstructorCard key={i} instructor={inst} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function InstructorCard({
  instructor,
  index,
}: {
  instructor: (typeof instructors)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useScrollReveal(ref, `stagger-${(index % 5) + 1}`);

  return (
    <div
      ref={ref}
      className={`reveal-on-scroll stagger-${(index % 5) + 1} group text-center`}
    >
      <div className="relative inline-block mb-4">
        {/* Glow ring */}
        <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{ background: "radial-gradient(circle, rgba(155,93,229,0.4) 0%, transparent 70%)", transform: "scale(1.3)" }} />

        <div className="relative w-20 h-20 mx-auto rounded-full overflow-hidden border-2 border-white/10 group-hover:border-[#9B5DE5]/50 transition-colors duration-300">
          <img
            src={instructor.avatar}
            alt={instructor.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Company badge */}
        <div className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full glass-card border border-[#9B5DE5]/40 flex items-center justify-center">
          <span className="syne-font text-[9px] text-[#9B5DE5] font-bold">
            {instructor.company.slice(0, 2)}
          </span>
        </div>
      </div>

      <h4 className="bengali-heading text-sm text-white font-semibold mb-1">
        {instructor.name}
      </h4>
      <p className="bengali-body text-xs text-white/40 mb-1">{instructor.title}</p>
      <span className="syne-font text-xs text-[#9B5DE5]">{instructor.courses}</span>
    </div>
  );
}
