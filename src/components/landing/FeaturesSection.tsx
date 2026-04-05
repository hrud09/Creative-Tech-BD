import { useRef } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Globe, Users, Award, Zap } from "lucide-react";

const features = [
  {
    icon: Globe,
    number: "০১",
    title: "বাংলায় শেখো",
    description:
      "মাতৃভাষায় জটিল বিষয় সহজে বুঝুন। সব কোর্স সম্পূর্ণ বাংলায় পরিচালিত — সাবটাইটেল থেকে ফোরাম পর্যন্ত।",
    accent: "#00E5FF",
    delay: 1,
  },
  {
    icon: Users,
    number: "০২",
    title: "ইন্ডাস্ট্রি এক্সপার্ট",
    description:
      "আন্তর্জাতিক স্টুডিও ও কোম্পানিতে কর্মরত প্রফেশনালদের কাছ থেকে রিয়েল-ওয়ার্ল্ড অভিজ্ঞতা নিন।",
    accent: "#9B5DE5",
    delay: 2,
  },
  {
    icon: Award,
    number: "০৩",
    title: "সার্টিফিকেট পাও",
    description:
      "ইন্ডাস্ট্রি-স্বীকৃত সার্টিফিকেট অর্জন করুন যা আপনার পোর্টফোলিও ও ক্যারিয়ারকে এগিয়ে নেবে।",
    accent: "#00E5FF",
    delay: 3,
  },
  {
    icon: Zap,
    number: "০৪",
    title: "প্রজেক্ট-ভিত্তিক শিক্ষা",
    description:
      "শুধু তত্ত্ব নয়, প্রতিটি কোর্সে রিয়েল প্রজেক্ট তৈরি করুন এবং পোর্টফোলিও গড়ে তুলুন।",
    accent: "#9B5DE5",
    delay: 4,
  },
];

export default function FeaturesSection() {
  const headerRef = useRef<HTMLDivElement>(null);
  useScrollReveal(headerRef);

  return (
    <section className="py-32 bg-[#0D0F14] relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-32 bg-gradient-to-b from-transparent via-[#00E5FF]/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        <div ref={headerRef} className="reveal-on-scroll mb-20">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-8 h-px bg-[#00E5FF]" />
            <span className="syne-font text-xs text-[#00E5FF] uppercase tracking-widest">
              Why Us
            </span>
          </div>
          <h2 className="bengali-heading text-5xl text-white mb-4 max-w-2xl leading-tight">
            কেন আমাদের প্ল্যাটফর্ম
            <span className="gradient-text-cyan"> আলাদা</span>?
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feat, i) => (
            <FeatureCard key={i} feature={feat} index={i} />
          ))}
        </div>

        {/* Stats row */}
        <StatsRow />
      </div>
    </section>
  );
}

const stats = [
  { num: "১০,০০০+", label: "সক্রিয় শিক্ষার্থী", color: "#00E5FF" },
  { num: "৫০+", label: "বিশেষজ্ঞ শিক্ষক", color: "#9B5DE5" },
  { num: "৯৫%", label: "কোর্স সম্পন্ন", color: "#00E5FF" },
  { num: "৪.৯/৫", label: "গড় রেটিং", color: "#9B5DE5" },
];

function StatItem({ stat, index }: { stat: typeof stats[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useScrollReveal(ref, `stagger-${index + 1}`);
  return (
    <div
      ref={ref}
      className={`reveal-on-scroll stagger-${index + 1} text-center`}
    >
      <div
        className="syne-font font-black text-4xl mb-2"
        style={{ color: stat.color }}
      >
        {stat.num}
      </div>
      <div className="bengali-body text-sm text-white/50">{stat.label}</div>
    </div>
  );
}

function StatsRow() {
  return (
    <div className="mt-20 p-8 rounded-3xl glass-card border border-white/[0.06]">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((stat, i) => (
          <StatItem key={i} stat={stat} index={i} />
        ))}
      </div>
    </div>
  );
}

function FeatureCard({
  feature,
  index,
}: {
  feature: (typeof features)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useScrollReveal(ref, `stagger-${(index % 4) + 1}`);
  const Icon = feature.icon;

  return (
    <div
      ref={ref}
      className={`reveal-on-scroll stagger-${(index % 4) + 1} p-7 rounded-2xl glass-card border border-white/[0.05] hover:border-white/10 transition-all duration-300 group`}
    >
      <div className="flex items-start justify-between mb-6">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300"
          style={{
            background: `${feature.accent}10`,
            border: `1px solid ${feature.accent}30`,
          }}
        >
          <Icon
            size={22}
            style={{ color: feature.accent }}
            className="group-hover:scale-110 transition-transform duration-200"
          />
        </div>
        <span
          className="syne-font font-black text-5xl leading-none opacity-10 group-hover:opacity-20 transition-opacity"
          style={{ color: feature.accent }}
        >
          {feature.number}
        </span>
      </div>

      <h3 className="bengali-heading text-xl text-white mb-3 font-bold">
        {feature.title}
      </h3>
      <p className="bengali-body text-sm text-white/50 leading-relaxed">
        {feature.description}
      </p>
    </div>
  );
}
