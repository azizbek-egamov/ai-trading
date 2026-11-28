import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { Reveal } from './Reveal';
import {
  BookOpen,
  Play,
  Clock,
  Eye,
  CheckCircle2,
  X,
  Sparkles,
  ArrowRight,
  ShieldCheck,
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
    <section className="py-16 md:py-24 bg-white border-t border-slate-200" id="academy">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <Reveal direction="up">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-1 text-xs font-black uppercase tracking-wider text-indigo-800">
              <GraduationCap className="h-4 w-4 text-indigo-600" />
              <span>XF Treyding Akademiyasi</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Bilimdan Strategiyaga:{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-700">
                Professional Darsliklar
              </span>
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Treyder bo‘lishni xohlaysizmi? Pip va lot tushunchasidan boshlab, Smart Money, likvidlik va risk-menejmentning oltin qoidalarigacha bosqichma-bosqich o‘rganing.
            </p>
          </div>
        </Reveal>

        {/* Categories Bar */}
        <Reveal direction="up" delay={80}>
          <div className="flex items-center justify-center gap-2 flex-wrap mb-10">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setSelectedCategory(cat.key)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                  selectedCategory === cat.key
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20 font-black'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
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
            <div className="p-12 text-center text-xs font-bold text-slate-400">
              Darsliklar yuklanmoqda...
            </div>
          ) : filteredLessons.length === 0 ? (
            <div className="p-12 text-center rounded-3xl border border-slate-200 bg-slate-50">
              <BookOpen className="mx-auto h-10 w-10 text-slate-300 mb-3" />
              <h4 className="text-sm font-bold text-slate-800">Ushbu bo‘limda darslar hali yuklanmadi</h4>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {filteredLessons.map((lesson) => (
                <div
                  key={lesson.id}
                  onClick={() => handleOpenLesson(lesson)}
                  className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-4 shadow-xs hover:shadow-xl transition hover:-translate-y-1 cursor-pointer group"
                >
                  <div>
                    {/* Thumbnail */}
                    <div className="relative mb-3.5 aspect-video w-full rounded-2xl bg-slate-100 overflow-hidden border border-slate-100">
                      {lesson.thumbnail_url ? (
                        <img
                          src={lesson.thumbnail_url}
                          alt={lesson.title}
                          className="h-full w-full object-cover group-hover:scale-105 transition duration-300"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-indigo-50 text-indigo-500">
                          <BookOpen className="h-8 w-8" />
                        </div>
                      )}
                      
                      {/* Play overlay button */}
                      <div className="absolute inset-0 bg-slate-950/20 group-hover:bg-slate-950/40 transition flex items-center justify-center">
                        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-indigo-600 shadow-lg group-hover:scale-110 transition">
                          <Play className="h-5 w-5 fill-current ml-0.5" />
                        </div>
                      </div>

                      <span className="absolute top-2.5 left-2.5 rounded-lg bg-slate-900/80 px-2 py-0.5 text-[10px] font-black text-white backdrop-blur-md">
                        #{lesson.order}-Dars
                      </span>

                      <span className="absolute bottom-2.5 right-2.5 rounded-lg bg-slate-900/80 px-2 py-0.5 text-[10px] font-black font-mono text-white backdrop-blur-md flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {lesson.duration_minutes} daq
                      </span>
                    </div>

                    <div className="mb-2">
                      <span className="rounded-md bg-indigo-50 border border-indigo-200 px-2 py-0.5 text-[10px] font-black text-indigo-800 uppercase tracking-wider">
                        {lesson.category_display}
                      </span>
                    </div>

                    <h3 className="text-sm font-black text-slate-900 line-clamp-2 mb-2 leading-snug group-hover:text-indigo-600 transition">
                      {lesson.title}
                    </h3>

                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed mb-3">
                      {lesson.description}
                    </p>
                  </div>

                  <div className="border-t border-slate-100 pt-3 flex items-center justify-between text-[11px]">
                    <span className="flex items-center gap-1 text-slate-500">
                      <Eye className="h-3.5 w-3.5 text-slate-400" />
                      {lesson.views_count} ko‘rildi
                    </span>
                    <span className="font-black text-indigo-700 flex items-center gap-1">
                      <span>Tomosha qilish</span>
                      <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition" />
                    </span>
                  </div>

                </div>
              ))}
            </div>
          )}
        </Reveal>

      </div>

      {/* ACTIVE LESSON VIDEO MODAL */}
      {activeLesson && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto animate-fade-in">
          <div className="relative w-full max-w-3xl rounded-3xl border border-slate-800 bg-slate-900 text-white p-6 sm:p-8 shadow-2xl my-8">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-4">
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-indigo-400">
                  #{activeLesson.order}-Dars • {activeLesson.category_display}
                </span>
                <h3 className="text-lg font-black text-white mt-0.5">
                  {activeLesson.title}
                </h3>
              </div>
              <button
                onClick={() => setActiveLesson(null)}
                className="rounded-xl p-2 text-slate-400 hover:bg-slate-800 hover:text-white transition cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Video Player */}
            <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-black mb-5 border border-slate-800">
              <iframe
                src={activeLesson.video_url}
                title={activeLesson.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>

            {/* Description & Key Takeaways */}
            <div className="space-y-4">
              <div>
                <h4 className="text-xs font-black uppercase tracking-wider text-slate-400 mb-1">
                  Dars Haqida:
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {activeLesson.description}
                </p>
              </div>

              {activeLesson.key_takeaways && (
                <div className="rounded-2xl border border-indigo-900/50 bg-indigo-950/40 p-4 space-y-2">
                  <h4 className="text-xs font-black uppercase tracking-wider text-indigo-300 flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
                    Asosiy Xulosalar & Oltin Qoidalar:
                  </h4>
                  <div className="text-xs text-indigo-100 whitespace-pre-line leading-relaxed">
                    {activeLesson.key_takeaways}
                  </div>
                </div>
              )}
            </div>

            <div className="border-t border-slate-800 pt-4 mt-6 flex items-center justify-between">
              <span className="text-xs text-slate-500">
                Davomiyligi: <strong className="text-slate-300">{activeLesson.duration_minutes} daqiqa</strong>
              </span>
              <button
                onClick={() => setActiveLesson(null)}
                className="rounded-xl bg-slate-800 px-5 py-2 text-xs font-black text-white hover:bg-slate-700 transition cursor-pointer"
              >
                Yopish
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
