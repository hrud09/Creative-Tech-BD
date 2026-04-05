import { useRef } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Check, ArrowRight, Zap } from "lucide-react";

const plans = [
  {
    name: "স্টার্টার",
    price: "৳৯৯৯",
    period: "/মাস",
    description: "নতুনদের জন্য আদর্শ",
    features: [
      "৫টি কোর্সে অ্যাক্সেস",
      "সার্টিফিকেট",
      "কমিউনিটি ফোরাম",
      "মোবাইল অ্যাপ",
    ],
    accent: "#9B5DE5",
    popular: false,
  },
  {
    name: "প্রো",
    price: "৳১,৯৯৯",
    period: "/মাস",
    description: "সিরিয়াস লার্নারদের জন্য",
    features: [
      "সব কোর্সে আনলিমিটেড অ্যাক্সেস",
      "ইন্ডাস্ট্রি সার্টিফিকেট",
      "লাইভ মেন্টরিং",
      "প্রজেক্ট রিভিউ",
      "ক্যারিয়ার সাপোর্ট",
      "১:১ সেশন (মাসে ২টি)",
    ],
    accent: "#00E5FF",
    popular: true,
  },
  {
    name: "লাইফটাইম",
    price: "৳১৪,৯৯৯",
    period: " একবার",
    description: "সর্বোচ্চ মূল্য সাশ্রয়",
    features: [
      "সব কোর্সে চিরজীবন অ্যাক্সেস",
      "সব ভবিষ্যৎ কোর্স",
      "প্রিমিয়াম সার্টিফিকেট",
      "আনলিমিটেড মেন্টরিং",
      "জব প্লেসমেন্ট সাপোর্ট",
    ],
    accent: "#9B5DE5",
    popular: false,
  },
];

export default function PricingSection() {
  const headerRef = useRef<HTMLDivElement>(null);
  useScrollReveal(headerRef);

  return (
    <section id="pricing" className="py-32 bg-[#0D0F14] relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(155,93,229,0.06) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6">
        <div ref={headerRef} className="reveal-on-scroll text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4 justify-center">
            <div className="w-8 h-px bg-[#9B5DE5]" />
            <span className="syne-font text-xs text-[#9B5DE5] uppercase tracking-widest">
              Pricing
            </span>
            <div className="w-8 h-px bg-[#9B5DE5]" />
          </div>
          <h2 className="bengali-heading text-5xl text-white mb-4">
            সাশ্রয়ী মূল্যে
            <span className="gradient-text-cyan"> বিশ্বমানের</span> শিক্ষা
          </h2>
          <p className="bengali-body text-white/50 text-lg max-w-xl mx-auto">
            আপনার বাজেট ও লক্ষ্য অনুযায়ী সঠিক প্ল্যানটি বেছে নিন
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 items-center">
          {plans.map((plan, i) => (
            <PricingCard key={i} plan={plan} index={i} />
          ))}
        </div>

        {/* Bottom CTA strip */}
        <div className="mt-16 p-8 rounded-3xl relative overflow-hidden" style={{
          background: "linear-gradient(135deg, rgba(0,229,255,0.08) 0%, rgba(155,93,229,0.08) 100%)",
          border: "1px solid rgba(0,229,255,0.15)"
        }}>
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="bengali-heading text-2xl text-white mb-2">
                এখনই শুরু করুন — বিনামূল্যে ট্রায়াল পান
              </h3>
              <p className="bengali-body text-white/50">
                ৭ দিনের ফ্রি ট্রায়াল · কোনো ক্রেডিট কার্ড প্রয়োজন নেই
              </p>
            </div>
            <a
              href="#"
              className="cta-pulse flex-shrink-0 inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-[#00E5FF] to-[#9B5DE5] text-black font-bold bengali-body text-base hover:opacity-90 transition-opacity whitespace-nowrap"
            >
              <Zap size={18} />
              ফ্রি ট্রায়াল শুরু করুন
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function PricingCard({ plan, index }: { plan: (typeof plans)[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useScrollReveal(ref, `stagger-${(index % 3) + 1}`);

  return (
    <div
      ref={ref}
      className={`reveal-on-scroll stagger-${(index % 3) + 1} relative p-8 rounded-2xl flex flex-col transition-all duration-300 ${
        plan.popular
          ? "scale-105 shadow-2xl"
          : "glass-card border border-white/[0.05] hover:border-white/10"
      }`}
      style={
        plan.popular
          ? {
              background:
                "linear-gradient(145deg, rgba(0,229,255,0.08) 0%, rgba(155,93,229,0.08) 100%)",
              border: `1px solid ${plan.accent}40`,
              boxShadow: `0 0 40px ${plan.accent}10`,
            }
          : {}
      }
    >
      {plan.popular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-[#00E5FF] to-[#9B5DE5] text-black syne-font text-xs font-bold">
            <Zap size={11} />
            সবচেয়ে জনপ্রিয়
          </div>
        </div>
      )}

      <div className="mb-8">
        <div
          className="bengali-body text-sm font-semibold mb-1"
          style={{ color: plan.accent }}
        >
          {plan.name}
        </div>
        <div className="flex items-end gap-1 mb-2">
          <span className="syne-font font-black text-4xl text-white">
            {plan.price}
          </span>
          <span className="bengali-body text-white/40 mb-1 text-sm">
            {plan.period}
          </span>
        </div>
        <p className="bengali-body text-white/40 text-sm">{plan.description}</p>
      </div>

      <ul className="space-y-3 mb-8 flex-1">
        {plan.features.map((feat, i) => (
          <li key={i} className="flex items-start gap-3">
            <Check
              size={15}
              className="mt-0.5 flex-shrink-0"
              style={{ color: plan.accent }}
            />
            <span className="bengali-body text-sm text-white/60">{feat}</span>
          </li>
        ))}
      </ul>

      <button
        className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold bengali-body transition-all duration-200"
        style={
          plan.popular
            ? {
                background: `linear-gradient(135deg, #00E5FF, #9B5DE5)`,
                color: "black",
              }
            : {
                border: `1px solid ${plan.accent}40`,
                color: plan.accent,
                background: `${plan.accent}08`,
              }
        }
      >
        শুরু করুন
        <ArrowRight size={15} />
      </button>
    </div>
  );
}
