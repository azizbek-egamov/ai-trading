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

export const AcademySection: React.FC = () => {
  const [lessons, setLessons] = useState<AcademyLesson[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [activeLesson, setActiveLesson] = useState<AcademyLesson | null>(null);

  useEffect(() => {
    const fetchLessons = async () => {
      try {
        setLoading(true);
        const res = await api.get('/academy/lessons/');
        setLessons(res.data.results || res.data || []);
      } catch (err) {
        console.error('Akademiya darslarini yuklashda xatolik:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchLessons();
  }, []);

  const handleOpenLesson = async (lesson: AcademyLesson) => {
    setActiveLesson(lesson);
    try {
      await api.post(`/academy/lessons/${lesson.id}/increment_view/`);
      setLessons(prev =>
        prev.map(l => (l.id === lesson.id ? { ...l, views_count: l.views_count + 1 } : l))
      );
    } catch (e) {
      // ignore
    }
  };

  const categories = [
    { key: 'ALL', label: 'Barcha Darslar' },
    { key: 'BEGINNER', label: '🟢 Noldan Boshlash' },
    { key: 'RISK_MGMT', label: '🛡️ Risk-Menejment' },
    { key: 'TECHNICAL', label: '📈 Texnik Tahlil' },
    { key: 'STRATEGY', label: '🎯 Savdo Strategiyalari' },
  ];

  const filteredLessons = lessons.filter(l => {
    if (selectedCategory === 'ALL') return true;
    return l.category === selectedCategory;
  });

  return (
    <section className="relative py-16 md:py-24 border-t border-[rgba(120,180,255,0.12)]" id="academy">
      {/* Background ambient light */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-7xl h-[450px] bg-[radial-gradient(ellipse_at_center,rgba(61,149,255,0.06)_0%,transparent_75%)]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <Reveal direction="up">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
            <div className="ld-badge inline-flex items-center gap-2 font-mono text-xs">
              <GraduationCap className="h-4 w-4 text-[#3fe0ff]" />
              <span>XF Treyding Akademiyasi</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight font-display">
              Bilimdan Strategiyaga:{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3fe0ff] via-[#3d95ff] to-[#8b7cff]">
                Professional Darsliklar
              </span>
            </h2>
            <p className="text-[#8fa2c6] text-sm sm:text-base leading-relaxed font-sans">
              Treyder bo‘lishni xohlaysizmi? Pip va lot tushunchasidan boshlab, Smart Money, likvidlik va risk-menejmentning oltin qoidalarigacha bosqichma-bosqich o‘rganing.
            </p>
          </div>
        </Reveal>

        {/* Categories Bar */}
        <Reveal direction="up" delay={80}>
          <div className="flex items-center justify-center gap-2.5 flex-wrap mb-10">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setSelectedCategory(cat.key)}
                className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition cursor-pointer ${
                  selectedCategory === cat.key
                    ? 'bg-[#3d95ff] text-white shadow-[0_0_15px_rgba(61,149,255,0.4)]'
                    : 'text-[#8fa2c6] hover:text-white hover:bg-[#101b38] bg-[#080e1e]/80 border border-[rgba(120,180,255,0.12)]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Lessons Grid */}
        <Reveal direction="up" delay={140}>
          {loading ? (
            <div className="p-12 text-center text-xs font-mono text-[#8fa2c6]">
              Darsliklar yuklanmoqda...
            </div>
          ) : filteredLessons.length === 0 ? (
            <div className="p-12 text-center ld-card !rounded-3xl">
              <BookOpen className="mx-auto h-10 w-10 text-[#5e6f92] mb-3" />
              <h4 className="text-sm font-bold text-white font-display">Ushbu bo‘limda darslar hali yuklanmadi</h4>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {filteredLessons.map((lesson) => (
                <div
                  key={lesson.id}
                  onClick={() => handleOpenLesson(lesson)}
                  className="ld-card !rounded-3xl !p-4 flex flex-col justify-between hover:border-[#3fe0ff]/50 transition duration-300 hover:-translate-y-1 cursor-pointer group"
                >
                  <div>
                    {/* Thumbnail */}
                    <div className="relative mb-3.5 aspect-video w-full rounded-2xl bg-[#080e1e] overflow-hidden border border-[rgba(120,180,255,0.12)]">
                      {lesson.thumbnail_url ? (
                        <img
                          src={lesson.thumbnail_url}
                          alt={lesson.title}
                          className="h-full w-full object-cover group-hover:scale-105 transition duration-300"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-[#0d1730] text-[#3fe0ff]">
                          <BookOpen className="h-8 w-8" />
                        </div>
                      )}
                      
                      {/* Play overlay button */}
                      <div className="absolute inset-0 bg-slate-950/30 group-hover:bg-slate-950/50 transition flex items-center justify-center">
                        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 text-white shadow-[0_0_20px_rgba(63,224,255,0.45)] group-hover:scale-110 transition border border-white/30">
                          <Play className="h-5 w-5 fill-current ml-0.5" />
                        </div>
                      </div>

                      <span className="absolute top-2.5 left-2.5 rounded-lg bg-slate-950/80 px-2 py-0.5 text-[10px] font-mono font-bold text-white backdrop-blur-md">
                        #{lesson.order}-Dars
                      </span>

                      <span className="absolute bottom-2.5 right-2.5 rounded-lg bg-slate-950/80 px-2 py-0.5 text-[10px] font-mono font-bold text-white backdrop-blur-md flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {lesson.duration_minutes} daq
                      </span>
                    </div>

                    <div className="mb-2">
                      <span className="rounded-md bg-[#3d95ff]/15 border border-[#3d95ff]/35 px-2 py-0.5 text-[10px] font-mono font-bold text-[#3fe0ff] uppercase tracking-wider">
                        {lesson.category_display}
                      </span>
                    </div>

                    <h3 className="text-sm font-bold text-white line-clamp-2 mb-2 leading-snug group-hover:text-[#3fe0ff] transition font-sans">
                      {lesson.title}
                    </h3>

                    <p className="text-xs text-[#8fa2c6] line-clamp-2 leading-relaxed mb-3 font-sans">
                      {lesson.description}
                    </p>
                  </div>

                  <div className="border-t border-[rgba(120,180,255,0.12)] pt-3 flex items-center justify-between text-[11px] font-mono">
                    <span className="flex items-center gap-1 text-[#5e6f92]">
                      <Eye className="h-3.5 w-3.5 text-[#5e6f92]" />
                      {lesson.views_count} ko‘rildi
                    </span>
                    <span className="font-bold text-[#3fe0ff] flex items-center gap-1 group-hover:translate-x-1 transition">
                      <span>Tomosha</span>
                      <ArrowRight className="h-3 w-3" />
                    </span>
                  </div>

                </div>
              ))}
            </div>
          )}
        </Reveal>

      </div>

      {/* ACTIVE LESSON VIDEO MODAL BILAN SILLIQ ENTER VA EXIT ANIMATSIYASI */}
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
      <div className={`${cardClasses} relative w-full max-w-3xl rounded-3xl border border-[rgba(120,180,255,0.25)] bg-[#0c162e]/95 text-white p-5 sm:p-7 shadow-2xl my-auto max-h-[90vh] overflow-y-auto`}>
        <div className="flex items-center justify-between border-b border-[rgba(120,180,255,0.15)] pb-4 mb-4 gap-3">
          <div className="min-w-0 pr-2">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#3fe0ff] block truncate">
              #{currentLesson.order}-Dars • {currentLesson.category_display}
            </span>
            <h3 className="text-base sm:text-lg font-bold text-white mt-0.5 font-display truncate">
              {currentLesson.title}
            </h3>
          </div>
          <button
            onClick={triggerClose}
            className="rounded-xl p-2 text-[#8fa2c6] hover:bg-[#101c38] hover:text-white transition cursor-pointer shrink-0"
            aria-label="Yopish"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Video Player */}
        <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-black mb-5 border border-[rgba(120,180,255,0.15)]">
          <iframe
            src={currentLesson.video_url}
            title={currentLesson.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="h-full w-full border-0"
          />
        </div>

        {/* Description & Key Takeaways */}
        <div className="space-y-4">
          <div>
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#8fa2c6] mb-1">
              Dars Haqida:
            </h4>
            <p className="text-xs text-[#cad8f0] leading-relaxed font-sans">
              {currentLesson.description}
            </p>
          </div>

          {currentLesson.key_takeaways && (
            <div className="rounded-2xl border border-[#3d95ff]/35 bg-[#081024]/80 p-4 space-y-2">
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#3fe0ff] flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-[#3fe0ff]" />
                Asosiy Xulosalar & Oltin Qoidalar:
              </h4>
              <div className="text-xs text-[#cad8f0] whitespace-pre-line leading-relaxed font-sans">
                {currentLesson.key_takeaways}
              </div>
            </div>
          )}
        </div>

        <div className="border-t border-[rgba(120,180,255,0.15)] pt-4 mt-6 flex items-center justify-between">
          <span className="text-xs text-[#8fa2c6] font-mono">
            Davomiyligi: <strong className="text-white">{currentLesson.duration_minutes} daqiqa</strong>
          </span>
          <button
            onClick={triggerClose}
            className="ld-btn2 !py-2 !px-5 text-xs font-mono font-bold cursor-pointer"
          >
            Yopish
          </button>
        </div>

      </div>
    </div>
  );
};
