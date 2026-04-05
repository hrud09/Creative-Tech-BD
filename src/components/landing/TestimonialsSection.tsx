import { useRef } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    quote:
      "ক্রিয়েটিভটেক আমার জীবন পরিবর্তন করে দিয়েছে। মাত্র ৬ মাসে আমি গেম ডেভেলপার হিসেবে একটি আন্তর্জাতিক কোম্পানিতে চাকরি পেয়েছি। বাংলায় শেখার সুযোগ পেয়ে অনেক কঠিন বিষয়গুলো সহজে বুঝতে পেরেছি।",
    name: "মাহমুদুল হাসান",
    course: "গেম ডেভেলপমেন্ট: আনরিয়েল ইঞ্জিন",
    location: "ঢাকা, বাংলাদেশ",
    avatar:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=120&q=80",
    stars: 5,
  },
  {
    quote:
      "থ্রিডি মডেলিং কোর্সটি অবিশ্বাস্য ছিল। শিক্ষকরা শুধু শেখান না, তারা ক্যারিয়ার গড়তেও সাহায্য করেন। এখন আমি ফ্রিল্যান্সার হিসেবে আন্তর্জাতিক ক্লায়েন্টদের সাথে কাজ করছি।",
    name: "সুমাইয়া বেগম",
    course: "থ্রিডি ক্যারেক্টার মডেলিং",
    location: "চট্টগ্রাম, বাংলাদেশ",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&q=80",
    stars: 5,
  },
  {
    quote:
      "VFX কোর্সটি শেষ করার পর আমার পোর্টফোলিও দেখে একটি ঢাকার প্রোডাকশন হাউস আমাকে হায়ার করেছে। প্রজেক্ট-ভিত্তিক শিক্ষা পদ্ধতি সত্যিই অনন্য।",
    name: "রাকিবুল ইসলাম",
    course: "ভিজ্যুয়াল ইফেক্টস মাস্টারক্লাস",
    location: "সিলেট, বাংলাদেশ",
    avatar:
      "https://images.unsplash.com/photo-1548372290-8d01b6c8e78c?w=120&q=80",
    stars: 5,
  },
];

export default function TestimonialsSection() {
  const headerRef = useRef<HTMLDivElement>(null);
  useScrollReveal(headerRef);

  return (
    <section className="py-32 relative overflow-hidden" style={{ background: "#0a0c10" }}>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(0,229,255,0.05) 0%, transparent 60%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6">
        <div ref={headerRef} className="reveal-on-scroll mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-8 h-px bg-[#00E5FF]" />
            <span className="syne-font text-xs text-[#00E5FF] uppercase tracking-widest">
              Testimonials
            </span>
          </div>
          <h2 className="bengali-heading text-5xl text-white mb-4">
            শিক্ষার্থীরা যা বলেন
          </h2>
          <p className="bengali-body text-white/50 text-lg">
            আমাদের হাজারো সফল শিক্ষার্থীর কণ্ঠস্বর
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <TestimonialCard key={i} testimonial={t} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({
  testimonial,
  index,
}: {
  testimonial: (typeof testimonials)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useScrollReveal(ref, `stagger-${(index % 3) + 1}`);

  return (
    <div
      ref={ref}
      className={`reveal-on-scroll stagger-${(index % 3) + 1} p-8 rounded-2xl glass-card border border-white/[0.05] hover:border-[#00E5FF]/20 transition-all duration-300 flex flex-col`}
    >
      <div className="flex items-start justify-between mb-6">
        <div className="flex gap-1">
          {Array.from({ length: testimonial.stars }).map((_, i) => (
            <Star
              key={i}
              size={14}
              className="fill-[#00E5FF] text-[#00E5FF]"
            />
          ))}
        </div>
        <Quote size={20} className="text-[#9B5DE5] opacity-50 rotate-180" />
      </div>

      <p className="bengali-body text-white/70 text-base leading-relaxed mb-8 flex-1">
        "{testimonial.quote}"
      </p>

      <div className="flex items-center gap-4 pt-6 border-t border-white/[0.06]">
        <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#00E5FF]/20">
          <img
            src={testimonial.avatar}
            alt={testimonial.name}
            className="w-full h-full object-cover"
          />
        </div>
        <div>
          <div className="bengali-heading text-sm text-white font-semibold">
            {testimonial.name}
          </div>
          <div className="bengali-body text-xs text-[#00E5FF] opacity-70 mt-0.5">
            {testimonial.course}
          </div>
          <div className="bengali-body text-xs text-white/30 mt-0.5">
            {testimonial.location}
          </div>
        </div>
      </div>
    </div>
  );
}
