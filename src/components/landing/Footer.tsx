import { Facebook, Twitter, Instagram, Youtube, ArrowRight } from "lucide-react";

export default function Footer() {
  return (
    <footer id="footer" className="relative bg-[#080a0e] pt-20 pb-10 border-t border-white/[0.04]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Top grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-16">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#00E5FF] to-[#9B5DE5] flex items-center justify-center">
                <span className="syne-font font-black text-sm text-black">ক</span>
              </div>
              <span className="syne-font font-bold text-white text-lg tracking-tight">
                ক্রিয়েটিভ<span className="gradient-text-cyan">টেক</span>
              </span>
            </div>
            <p className="bengali-body text-sm text-white/40 leading-relaxed mb-6 max-w-xs">
              বাংলায় সর্বোচ্চ মানের ক্রিয়েটিভ টেকনোলজি শিক্ষা। তোমার স্বপ্নের ক্যারিয়ার শুরু হোক আজই।
            </p>
            {/* Social links */}
            <div className="flex items-center gap-3">
              {[
                { icon: Facebook, href: "#" },
                { icon: Twitter, href: "#" },
                { icon: Instagram, href: "#" },
                { icon: Youtube, href: "#" },
              ].map(({ icon: Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  className="w-9 h-9 rounded-xl glass-card border border-white/[0.06] flex items-center justify-center text-white/40 hover:text-[#00E5FF] hover:border-[#00E5FF]/30 transition-all"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Links columns */}
          {[
            {
              title: "কোর্স",
              links: ["গেম ডেভেলপমেন্ট", "থ্রিডি মডেলিং", "ভিএফএক্স", "মোশন ডিজাইন", "ডিজিটাল আর্ট"],
            },
            {
              title: "প্ল্যাটফর্ম",
              links: ["শিক্ষকবৃন্দ", "মূল্য তালিকা", "সার্টিফিকেট", "কমিউনিটি", "ব্লগ"],
            },
            {
              title: "সাপোর্ট",
              links: ["যোগাযোগ", "FAQ", "গোপনীয়তা নীতি", "শর্তাবলী", "রিফান্ড পলিসি"],
            },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="bengali-heading text-sm text-white font-semibold mb-4">
                {col.title}
              </h4>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="bengali-body text-sm text-white/40 hover:text-[#00E5FF] transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="py-8 border-y border-white/[0.04] mb-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h4 className="bengali-heading text-lg text-white mb-1">
                নিউজলেটারে যুক্ত হন
              </h4>
              <p className="bengali-body text-sm text-white/40">
                নতুন কোর্স ও অফার সম্পর্কে সবার আগে জানুন
              </p>
            </div>
            <div className="flex items-center gap-2 w-full md:w-auto">
              <input
                type="email"
                placeholder="আপনার ইমেইল লিখুন"
                className="bengali-body flex-1 md:w-72 px-4 py-3 rounded-xl glass-card border border-white/[0.08] text-white placeholder-white/30 text-sm focus:outline-none focus:border-[#00E5FF]/40 transition-colors bg-transparent"
              />
              <button className="p-3 rounded-xl bg-gradient-to-r from-[#00E5FF] to-[#9B5DE5] text-black hover:opacity-90 transition-opacity">
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="bengali-body text-xs text-white/25">
            © ২০২৪ ক্রিয়েটিভটেক। সর্বস্বত্ব সংরক্ষিত।
          </p>
          <p className="syne-font text-xs text-white/20">
            Made with ❤️ for Bengali Creatives
          </p>
        </div>
      </div>
    </footer>
  );
}
