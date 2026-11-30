import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { Reveal } from './Reveal';
import { useModalAnimation } from '../hooks/useModalAnimation';
import {
  BookOpen,
  Play,
  Clock,
  Eye,
  X,
  Sparkles,
  ArrowRight,
  GraduationCap
} from 'lucide-react';

interface AcademyLesson {
  id: number;
  title: string;
  category: string;
  category_display: string;
  video_url: string;
  thumbnail_url: string | null;
  duration_minutes: number;
  description: string;
  key_takeaways: string;
  order: number;
  is_free: boolean;
  views_count: number;
}

const DEFAULT_LESSONS: AcademyLesson[] = [
  {
    id: 1,
    title: 'Treyding asoslari',
    category: 'ASOSLAR',
    category_display: 'Asoslar',
    video_url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    thumbnail_url: null,
    duration_minutes: 12,
    description: '1-dars: Bozor qanday ishlaydi? Forex tushunchasi, valyuta juftliklari va lot.',
    key_takeaways: 'Forex bozori 24/5 ishlaydi.\nSpread va lot hisoblash asoslari.',
    order: 1,
    is_free: true,
    views_count: 1420,
  },
  {
    id: 2,
    title: 'Texnik tahlil. Asosiy tushunchalar',
    category: 'ASOSLAR',
    category_display: 'Asoslar',
    video_url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    thumbnail_url: null,
    duration_minutes: 18,
    description: '2-dars: Trend, qo‘llab-quvvatlash va qarshilik zonalari, yapon shamlari.',
    key_takeaways: 'Trend sizning do‘stingizdir.\nZonalar sham tanasi va soyasi bilan belgilanadi.',
    order: 2,
    is_free: true,
    views_count: 1180,
  },
  {
    id: 3,
    title: 'XAUUSD bo‘yicha strategiya',
    category: 'STRATEGIYALAR',
    category_display: 'Strategiyalar',
    video_url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    thumbnail_url: null,
    duration_minutes: 21,
    description: '3-dars: Oltin (Gold) bozoridagi impuls harakatlari va amaliy savdo misollari.',
    key_takeaways: 'Oltinda NFP va CPI yangiliklari yuqori volatillik yaratadi.\nSL qo‘ymasdan bitim ochilmaydi.',
    order: 3,
    is_free: true,
    views_count: 2340,
  },
  {
    id: 4,
    title: 'Treyding psixologiyasi',
    category: 'PSIXOLOGIYA',
    category_display: 'Psixologiya',
    video_url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    thumbnail_url: null,
    duration_minutes: 15,
    description: '4-dars: FOMO (fursatni boy berish qo‘rquvi) va his-tuyg‘ularni nazorat qilish.',
    key_takeaways: 'Yo‘qotilgan bitim ortidan o‘ch olish uchun qayta kirmang.\nHar bir savdo qoidalarga bo‘ysunsin.',
    order: 4,
    is_free: true,
    views_count: 980,
  },
  {
    id: 5,
    title: 'Risk-menejmentning oltin qoidalari',
    category: 'RISK',
    category_display: 'Risk',
    video_url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    thumbnail_url: null,
    duration_minutes: 19,
    description: '5-dars: Kapitalni saqlash, depozitning 1-2% dan ortig‘ini xavfga qo‘ymaslik.',
    key_takeaways: 'Bitta bitimda 1% dan ortiq xavf qilmang.\nR:R kamida 1:2 bo‘lishi shart.',
    order: 5,
    is_free: true,
    views_count: 1750,
  },
];

export const AcademySection: React.FC = () => {
  const [lessons, setLessons] = useState<AcademyLesson[]>(DEFAULT_LESSONS);
  const [loading, setLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('Barchasi');
  const [activeLesson, setActiveLesson] = useState<AcademyLesson | null>(null);

  useEffect(() => {
    const fetchLessons = async () => {
      try {
        const res = await api.get('/academy/lessons/').catch(() => null);
        if (res?.data && (res.data.results?.length || res.data.length)) {
          setLessons(res.data.results || res.data);
        }
      } catch (err) {
        console.error('Akademiya darslarini yuklashda xatolik:', err);
      }
    };
    fetchLessons();
  }, []);

  const handleOpenLesson = async (lesson: AcademyLesson) => {
    setActiveLesson(lesson);
    try {
      await api.post(`/academy/lessons/${lesson.id}/increment_view/`).catch(() => {});
      setLessons(prev =>
        prev.map(l => (l.id === lesson.id ? { ...l, views_count: l.views_count + 1 } : l))
      );
    } catch (e) {
      // ignore
    }
  };

  const CATEGORIES = [
    { key: 'Barchasi', label: 'Barchasi' },
    { key: 'ASOSLAR', label: 'Asoslar' },
    { key: 'STRATEGIYALAR', label: 'Strategiyalar' },
    { key: 'PSIXOLOGIYA', label: 'Psixologiya' },
    { key: 'RISK', label: 'Risk' },
  ];

  const filteredLessons = selectedCategory === 'Barchasi'
    ? lessons
    : lessons.filter(l => l.category.toUpperCase() === selectedCategory.toUpperCase());

  return (
    <section className="relative py-12 sm:py-20 bg-[#06070a] text-white" id="academy">
      {/* Background ambient light */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-7xl h-[450px] bg-[radial-gradient(ellipse_at_center,rgba(255,42,68,0.08)_0%,transparent_75%)]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 z-10 space-y-8">
        
        {/* Section Header matching Mockup */}
        <Reveal direction="up">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/10">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-[#ff2a44]/15 border border-[#ff2a44]/35 px-3 py-1 text-xs font-mono font-bold text-[#ff596f] mb-3">
                <GraduationCap className="h-4 w-4 text-[#ff2a44]" />
                <span>XF Treyding Akademiyasi</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-black text-white font-['Unbounded',sans-serif] tracking-tight">
                Darsliklar
              </h2>
              <p className="max-w-2xl text-[#9ca3af] text-xs sm:text-sm mt-1.5 font-sans">
                Treydingni noldan professional darajagacha o‘rganing
              </p>
            </div>
          </div>
        </Reveal>

        {/* Categories Bar matching Mockup */}
        <Reveal direction="up" delay={80}>
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
            {CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  onClick={() => setSelectedCategory(cat.key)}
                  className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition cursor-pointer shrink-0 ${
                    isActive
                      ? 'bg-[#ff2a44] text-white shadow-[0_0_15px_rgba(255,42,68,0.4)]'
                      : 'bg-[#0d0f15] text-[#9ca3af] hover:text-white border border-white/10 hover:border-white/20'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Lessons Grid matching Mockup */}
        <Reveal direction="up" delay={140}>
          {loading ? (
            <div className="p-12 text-center text-xs font-mono text-[#9ca3af]">
              Darsliklar yuklanmoqda...
            </div>
          ) : filteredLessons.length === 0 ? (
            <div className="p-12 text-center rounded-3xl border border-white/10 bg-[#0d0f15]">
              <BookOpen className="mx-auto h-10 w-10 text-[#6b7280] mb-3" />
              <h4 className="text-sm font-bold text-white font-['Unbounded',sans-serif]">
                Ushbu bo‘limda darslar hali yuklanmadi
              </h4>
            </div>
          ) : (
            <div className="grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredLessons.map((lesson) => (
                <div
                  key={lesson.id}
                  onClick={() => handleOpenLesson(lesson)}
                  className="rounded-3xl border border-[rgba(255,42,68,0.2)] bg-[#0d0f15]/95 p-4 sm:p-5 flex flex-col justify-between hover:border-[#ff2a44]/60 transition duration-300 hover:-translate-y-1 cursor-pointer group shadow-xl"
                >
                  <div>
                    {/* Thumbnail */}
                    <div className="relative mb-3.5 aspect-video w-full rounded-2xl bg-[#090b10] overflow-hidden border border-white/10">
                      {lesson.thumbnail_url ? (
                        <img
                          src={lesson.thumbnail_url}
                          alt={lesson.title}
                          className="h-full w-full object-cover group-hover:scale-105 transition duration-300"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-[#090b10] text-[#ff2a44]">
                          <BookOpen className="h-8 w-8 opacity-40" />
                        </div>
                      )}
                      
                      {/* Play overlay button */}
                      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition flex items-center justify-center">
                        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-r from-[#ff2a44] to-[#d60029] text-white shadow-[0_0_20px_rgba(255,42,68,0.6)] group-hover:scale-110 transition border border-white/30">
                          <Play className="h-5 w-5 fill-current ml-0.5" />
                        </div>
                      </div>

                      <span className="absolute top-2.5 left-2.5 rounded-lg bg-black/80 px-2 py-0.5 text-[10px] font-mono font-bold text-white backdrop-blur-md border border-white/10">
                        #{lesson.order}-Dars
                      </span>

                      <span className="absolute bottom-2.5 right-2.5 rounded-lg bg-black/80 px-2 py-0.5 text-[10px] font-mono font-bold text-white backdrop-blur-md flex items-center gap-1 border border-white/10">
                        <Clock className="h-3 w-3 text-[#ff2a44]" />
                        {lesson.duration_minutes} daq
                      </span>
                    </div>

                    <div className="mb-2">
                      <span className="rounded-md bg-[#ff2a44]/15 border border-[#ff2a44]/35 px-2 py-0.5 text-[10px] font-mono font-bold text-[#ff596f] uppercase tracking-wider">
                        {lesson.category_display}
                      </span>
                    </div>

                    <h3 className="text-sm sm:text-base font-bold text-white line-clamp-2 mb-1.5 leading-snug group-hover:text-[#ff596f] transition font-sans">
                      {lesson.title}
                    </h3>

                    <p className="text-xs text-[#9ca3af] line-clamp-2 leading-relaxed mb-3 font-sans">
                      {lesson.description}
                    </p>
                  </div>

                  <div className="border-t border-white/10 pt-3 flex items-center justify-between text-[11px] font-mono">
                    <span className="flex items-center gap-1 text-[#6b7280]">
                      <Eye className="h-3.5 w-3.5" />
                      {lesson.views_count} ko‘rildi
                    </span>
                    <span className="font-bold text-[#ff2a44] flex items-center gap-1 group-hover:translate-x-1 transition">
                      <span>Tomosha qilish</span>
                      <ArrowRight className="h-3 w-3" />
                    </span>
                  </div>

                </div>
              ))}
            </div>
          )}
        </Reveal>

      </div>

      {/* ACTIVE LESSON VIDEO MODAL */}
      <AcademyLessonModal lesson={activeLesson} onClose={() => setActiveLesson(null)} />

    </section>
  );
};

interface AcademyLessonModalProps {
  lesson: AcademyLesson | null;
  onClose: () => void;
}

const AcademyLessonModal: React.FC<AcademyLessonModalProps> = ({ lesson, onClose }) => {
  const { isRendered, triggerClose, backdropClasses, cardClasses } = useModalAnimation({
    isOpen: Boolean(lesson),
    onClose,
  });

  const activeLessonRef = React.useRef(lesson);
  if (lesson) activeLessonRef.current = lesson;
  const currentLesson = lesson || activeLessonRef.current;

  if (!isRendered || !currentLesson) return null;

  return (
    <div
      onClick={(e) => { if (e.target === e.currentTarget) triggerClose(); }}
      className={backdropClasses}
    >
      <div className={`${cardClasses} relative w-full max-w-3xl rounded-3xl border border-[rgba(255,42,68,0.25)] bg-[#090b10]/95 text-white p-5 sm:p-7 shadow-[0_25px_60px_rgba(0,0,0,0.9)] my-auto max-h-[90vh] overflow-y-auto`}>
        <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4 gap-3">
          <div className="min-w-0 pr-2">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#ff596f] block truncate">
              #{currentLesson.order}-Dars • {currentLesson.category_display}
            </span>
            <h3 className="text-base sm:text-lg font-bold text-white mt-0.5 font-['Unbounded',sans-serif] truncate">
              {currentLesson.title}
            </h3>
          </div>
          <button
            onClick={triggerClose}
            className="rounded-xl p-2 text-[#9ca3af] hover:bg-white/10 hover:text-white transition cursor-pointer shrink-0"
            aria-label="Yopish"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Video Player */}
        <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-black mb-5 border border-white/10 shadow-inner">
          <iframe
            src={currentLesson.video_url}
            title={currentLesson.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="h-full w-full border-0"
          />
        </div>

        {/* Description & Key Takeaways */}
        <div className="space-y-4 font-sans">
          <div>
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#9ca3af] mb-1">
              Dars Haqida:
            </h4>
            <p className="text-xs text-[#d1d5db] leading-relaxed">
              {currentLesson.description}
            </p>
          </div>

          {currentLesson.key_takeaways && (
            <div className="rounded-2xl border border-[rgba(255,42,68,0.2)] bg-[#0d0f15] p-4 space-y-2">
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#ff596f] flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-[#ff2a44]" />
                Asosiy Xulosalar & Oltin Qoidalar:
              </h4>
              <div className="text-xs text-[#e5e7eb] whitespace-pre-line leading-relaxed font-sans">
                {currentLesson.key_takeaways}
              </div>
            </div>
          )}
        </div>

        <div className="border-t border-white/10 pt-4 mt-6 flex items-center justify-between">
          <span className="text-xs text-[#9ca3af] font-mono">
            Davomiyligi: <strong className="text-white">{currentLesson.duration_minutes} daqiqa</strong>
          </span>
          <button
            onClick={triggerClose}
            className="py-2 px-5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs font-mono cursor-pointer transition"
          >
            Yopish
          </button>
        </div>

      </div>
    </div>
  );
};
