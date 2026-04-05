import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen mesh-gradient noise-overlay overflow-hidden flex items-center pt-16">
      {/* Floating orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full float-orb pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(155,93,229,0.12) 0%, transparent 70%)" }} />
      <div className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full float-orb-delay pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(0,229,255,0.1) 0%, transparent 70%)" }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full grid lg:grid-cols-2 gap-12 items-center py-20">
        {/* Left Content */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card neon-border-cyan mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-[#00E5FF] animate-pulse" />
            <span className="syne-font text-xs text-[#00E5FF] tracking-widest uppercase font-medium">
              বাংলার সেরা ক্রিয়েটিভ কোর্স
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="bengali-heading text-5xl md:text-6xl lg:text-7xl text-white leading-tight mb-6"
          >
            তোমার
            <span className="gradient-text-cyan block">সৃজনশীল</span>
            ক্যারিয়ার শুরু হোক{" "}
            <span className="relative inline-block">
              আজই
              <span className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-[#00E5FF] to-[#9B5DE5] rounded-full" />
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bengali-body text-lg text-white/50 leading-relaxed mb-10 max-w-lg"
          >
            গেম ডেভেলপমেন্ট, ৩ডি মডেলিং, ভিএফএক্স ও মোশন ডিজাইন — ইন্ডাস্ট্রি
            এক্সপার্টদের কাছ থেকে বাংলায় শিখুন এবং আন্তর্জাতিক মানের সার্টিফিকেট
            অর্জন করুন।
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="flex flex-wrap gap-4 items-center"
          >
            <a
              href="#pricing"
              onClick={(e) => {
                e.preventDefault();
                document
                  .querySelector("#pricing")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="cta-pulse inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-[#00E5FF] to-[#9B5DE5] text-black font-bold bengali-body text-base hover:opacity-90 transition-opacity"
            >
              এখনই ভর্তি হন
              <ArrowRight size={18} />
            </a>
            <button className="inline-flex items-center gap-3 text-white/60 hover:text-white transition-colors group">
              <div className="w-12 h-12 rounded-full glass-card border border-white/10 flex items-center justify-center group-hover:border-[#00E5FF]/40 transition-colors">
                <Play size={16} className="text-[#00E5FF] ml-0.5" />
              </div>
              <span className="bengali-body text-sm">ডেমো দেখুন</span>
            </button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.75 }}
            className="flex gap-8 mt-14 pt-8 border-t border-white/[0.07]"
          >
            {[
              { num: "১০,০০০+", label: "শিক্ষার্থী" },
              { num: "৫০+", label: "কোর্স" },
              { num: "৯৫%", label: "সন্তুষ্টি" },
            ].map((stat) => (
              <div key={stat.num}>
                <div className="syne-font font-black text-2xl text-white">
                  {stat.num}
                </div>
                <div className="bengali-body text-xs text-white/40 mt-0.5">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
          className="relative hidden lg:block"
        >
          {/* Main visual card */}
          <div className="relative rounded-3xl overflow-hidden" style={{ aspectRatio: "4/3" }}>
            <img
              src="https://images.unsplash.com/photo-1518791841217-8f162f1912da?w=800&q=80"
              alt="3D Creative Work"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D0F14] via-transparent to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0D0F14]/40 to-transparent" />

            {/* Overlay badges */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.9 }}
              className="absolute bottom-6 left-6 glass-card rounded-2xl p-4 neon-border-cyan"
            >
              <div className="syne-font text-xs text-[#00E5FF] uppercase tracking-widest mb-1">
                Live Course
              </div>
              <div className="bengali-body text-white font-semibold text-sm">
                গেম ডেভেলপমেন্ট ৩০১
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.1 }}
              className="absolute top-6 right-6 glass-card rounded-2xl p-3 border border-[#9B5DE5]/30"
            >
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#00E5FF] to-[#9B5DE5] flex items-center justify-center text-black text-xs font-black syne-font">
                  ৩ডি
                </div>
                <div>
                  <div className="syne-font text-[10px] text-white/40 uppercase">
                    New
                  </div>
                  <div className="bengali-body text-white text-xs font-medium">
                    থ্রিডি মডেলিং
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Grid of small thumbnails */}
          <div className="grid grid-cols-3 gap-3 mt-3">
            {[
              "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=200&q=70",
              "https://images.unsplash.com/photo-1592478411213-6153e4ebc07d?w=200&q=70",
              "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=200&q=70",
            ].map((src, i) => (
              <div key={i} className="rounded-xl overflow-hidden" style={{ aspectRatio: "4/3" }}>
                <img src={src} alt="" className="w-full h-full object-cover opacity-60 hover:opacity-100 transition-opacity" />
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0D0F14] to-transparent pointer-events-none" />
    </section>
  );
}
