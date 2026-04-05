import { useRef } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { ArrowRight } from "lucide-react";

interface Course {
  id: number;
  title: string;
  description: string;
  difficulty: string;
  difficultyColor: string;
  duration: string;
  students: string;
  image: string;
  large?: boolean;
  tall?: boolean;
}

const courses: Course[] = [
  {
    id: 1,
    title: "গেম ডেভেলপমেন্ট: আনরিয়েল ইঞ্জিন",
    description: "আনরিয়েল ইঞ্জিন ৫ ব্যবহার করে প্রফেশনাল গেম তৈরির সম্পূর্ণ গাইড",
    difficulty: "অ্যাডভান্সড",
    difficultyColor: "text-red-400 border-red-400/30 bg-red-400/10",
    duration: "৪৮ ঘন্টা",
    students: "৩,২০০+",
    image: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=600&q=80",
    large: true,
  },
  {
    id: 2,
    title: "থ্রিডি ক্যারেক্টার মডেলিং",
    description: "Blender দিয়ে সিনেমা-গ্রেড ক্যারেক্টার ডিজাইন করুন",
    difficulty: "মধ্যবর্তী",
    difficultyColor: "text-yellow-400 border-yellow-400/30 bg-yellow-400/10",
    duration: "৩২ ঘন্টা",
    students: "২,১০০+",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&q=75",
  },
  {
    id: 3,
    title: "ভিজ্যুয়াল ইফেক্টস মাস্টারক্লাস",
    description: "After Effects ও Nuke দিয়ে হলিউড-মানের VFX",
    difficulty: "অ্যাডভান্সড",
    difficultyColor: "text-red-400 border-red-400/30 bg-red-400/10",
    duration: "৬০ ঘন্টা",
    students: "১,৮০০+",
    image: "https://images.unsplash.com/photo-1536240478700-b869ad10e2fb?w=400&q=75",
    tall: true,
  },
  {
    id: 4,
    title: "মোশন গ্রাফিক্স ডিজাইন",
    description: "After Effects দিয়ে অ্যানিমেটেড বিজ্ঞাপন ও সোশ্যাল কনটেন্ট",
    difficulty: "শুরুর স্তর",
    difficultyColor: "text-green-400 border-green-400/30 bg-green-400/10",
    duration: "২৪ ঘন্টা",
    students: "৪,৫০০+",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400&q=75",
  },
  {
    id: 5,
    title: "ডিজিটাল ইলাস্ট্রেশন",
    description: "Procreate ও Photoshop দিয়ে কনসেপ্ট আর্ট এবং চরিত্র ডিজাইন",
    difficulty: "শুরুর স্তর",
    difficultyColor: "text-green-400 border-green-400/30 bg-green-400/10",
    duration: "২০ ঘন্টা",
    students: "৫,৬০০+",
    image: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=400&q=75",
  },
  {
    id: 6,
    title: "আর্কিটেকচারাল ভিজুয়ালাইজেশন",
    description: "3ds Max ও V-Ray দিয়ে ফটোরিয়েলিস্টিক রেন্ডার তৈরি",
    difficulty: "মধ্যবর্তী",
    difficultyColor: "text-yellow-400 border-yellow-400/30 bg-yellow-400/10",
    duration: "৩৬ ঘন্টা",
    students: "১,৪০০+",
    image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=400&q=75",
  },
];

function CourseCard({ course, index }: { course: Course; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useScrollReveal(ref, `stagger-${(index % 6) + 1}`);

  return (
    <div
      ref={ref}
      className={`card-wrapper relative overflow-hidden rounded-2xl glass-card glass-card-hover reveal-on-scroll stagger-${(index % 6) + 1} group cursor-pointer`}
      style={{ minHeight: course.large ? 400 : course.tall ? 340 : 280 }}
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={course.image}
          alt={course.title}
          className="w-full h-full object-cover opacity-40 group-hover:opacity-50 transition-opacity duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D0F14] via-[#0D0F14]/60 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-end p-6">
        <div className="flex items-center justify-between mb-3">
          <span className={`bengali-body text-xs px-3 py-1 rounded-full border font-medium ${course.difficultyColor}`}>
            {course.difficulty}
          </span>
          <div className="flex items-center gap-3 text-white/40">
            <span className="syne-font text-xs">{course.duration}</span>
            <span className="text-white/20">·</span>
            <span className="syne-font text-xs">{course.students}</span>
          </div>
        </div>

        <h3 className="bengali-heading text-xl text-white mb-2 leading-snug">
          {course.title}
        </h3>
        <p className="bengali-body text-sm text-white/50 leading-relaxed line-clamp-2">
          {course.description}
        </p>
      </div>

      {/* Hover reveal overlay */}
      <div className="card-reveal-overlay absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-[#0D0F14] via-[#0D0F14]/95 to-transparent">
        <button className="w-full flex items-center justify-center gap-2 py-3 px-5 rounded-xl border border-[#00E5FF]/40 text-[#00E5FF] bengali-body text-sm font-semibold hover:bg-[#00E5FF]/10 transition-colors">
          বিস্তারিত দেখুন
          <ArrowRight size={15} />
        </button>
      </div>
    </div>
  );
}

export default function CourseGrid() {
  const headerRef = useRef<HTMLDivElement>(null);
  useScrollReveal(headerRef);

  return (
    <section id="courses" className="py-32 bg-[#0D0F14]">
      <div className="max-w-7xl mx-auto px-6">
        <div ref={headerRef} className="reveal-on-scroll mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-8 h-px bg-[#00E5FF]" />
            <span className="syne-font text-xs text-[#00E5FF] uppercase tracking-widest">
              All Courses
            </span>
          </div>
          <h2 className="bengali-heading text-5xl text-white mb-4">
            সেরা কোর্সসমূহ
          </h2>
          <p className="bengali-body text-white/50 text-lg max-w-xl">
            ইন্ডাস্ট্রি এক্সপার্টদের দ্বারা তৈরি, বাস্তব প্রজেক্ট-ভিত্তিক কারিকুলাম
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Large featured card */}
          <div className="lg:col-span-2 lg:row-span-2">
            <CourseCard course={courses[0]} index={0} />
          </div>
          <CourseCard course={courses[1]} index={1} />
          <CourseCard course={courses[2]} index={2} />
          <CourseCard course={courses[3]} index={3} />
          <CourseCard course={courses[4]} index={4} />
          <CourseCard course={courses[5]} index={5} />
        </div>

        <div className="mt-12 text-center">
          <button className="inline-flex items-center gap-2 px-8 py-4 rounded-full glass-card neon-border-cyan text-[#00E5FF] bengali-body font-medium hover:bg-[#00E5FF]/10 transition-all">
            সকল কোর্স দেখুন
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
