import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, X } from 'lucide-react';
import { BLOG_ARTICLES } from '../data/content';
import { useApp } from '../context/AppContext';
import { SafeImage } from '../components/SafeImage';
import type { BlogArticle } from '../types';

export const BlogPage: React.FC = () => {
  const { navigate, lang, setCursorMode } = useApp();
  const [selectedArticle, setSelectedArticle] = useState<BlogArticle | null>(null);

  return (
    <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 py-6 space-y-8">
      <section className="rounded-[36px] md:rounded-[48px] bg-white dark:bg-[#1B1C20] border border-black/8 dark:border-white/8 p-8 sm:p-12">
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#8A8A8F]">
          HARMONY JOURNAL · DUBAI GUIDES
        </p>
        <h1 className="font-display text-4xl sm:text-6xl font-extralight tracking-[-0.03em] mt-3">
          {lang === 'ar' ? 'دليل السفر والمطارات في دبي.' : 'dubai travel & airport guides.'}
        </h1>
        <p className="text-sm sm:text-base text-[#6E6E73] dark:text-[#9C9EA6] max-w-2xl mt-4">
          Practical arrival protocols for DXB Terminal 3 and private jet terminals, executive DIFC planning, and curated architectural routes.
        </p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {BLOG_ARTICLES.map((article) => (
          <article
            key={article.id}
            onMouseEnter={() => setCursorMode('view')}
            onMouseLeave={() => setCursorMode(null)}
            onClick={() => {
              setCursorMode(null);
              setSelectedArticle(article);
            }}
            className="group rounded-[34px] bg-white dark:bg-[#1B1C20] border border-black/8 dark:border-white/8 p-6 flex flex-col justify-between gap-5 cursor-pointer hover:border-[#8FA3BD] transition-colors"
          >
            <div>
              <div className="aspect-[16/10] rounded-[24px] overflow-hidden mb-5 bg-[#ECECEF] dark:bg-[#141518]">
                <SafeImage
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="flex items-center gap-2 text-xs text-[#8A8A8F]">
                <span>{article.category}</span>
                <span aria-hidden="true">·</span>
                <span>{article.date}</span>
                <span aria-hidden="true">·</span>
                <span>{article.readTime}</span>
              </div>

              <h2 className="font-display text-xl sm:text-2xl font-normal mt-2 text-[#1A1A1A] dark:text-[#F4F4F6] group-hover:text-[#8FA3BD] transition-colors">
                {lang === 'ar' ? article.titleAr : article.title}
              </h2>

              <p className="text-sm text-[#6E6E73] dark:text-[#9C9EA6] mt-2 leading-relaxed">
                {article.excerpt}
              </p>
            </div>

            <div className="pt-3 border-t border-black/6 dark:border-white/10 flex items-center justify-between text-xs font-mono-tech uppercase tracking-wider">
              <span>Read Guide</span>
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </article>
        ))}
      </section>

      {/* Article Reader Drawer/Modal */}
      <AnimatePresence>
        {selectedArticle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedArticle(null)}
            className="fixed inset-0 z-50 bg-black/65 backdrop-blur-md flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl max-h-[86vh] overflow-y-auto rounded-[36px] bg-white dark:bg-[#1B1C20] border border-black/10 dark:border-white/10 p-7 sm:p-10 space-y-6"
            >
              <div className="flex items-center justify-between">
                <div className="text-xs text-[#8A8A8F] flex items-center gap-2">
                  <span>{selectedArticle.category}</span>
                  <span>·</span>
                  <span>{selectedArticle.readTime}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedArticle(null)}
                  aria-label="Close article"
                  className="w-9 h-9 rounded-full bg-[#F1F1F2] dark:bg-[#24262B] inline-flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <h2 className="font-display text-3xl font-light leading-tight">
                {lang === 'ar' ? selectedArticle.titleAr : selectedArticle.title}
              </h2>

              <div className="aspect-[16/9] rounded-[24px] overflow-hidden">
                <SafeImage
                  src={selectedArticle.image}
                  alt={selectedArticle.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-4 text-sm sm:text-base text-[#4A4A4F] dark:text-[#C4C6CE] leading-relaxed">
                {selectedArticle.content.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              <div className="pt-4 border-t border-black/8 dark:border-white/10 flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedArticle(null);
                    navigate({ page: 'booking' });
                  }}
                  className="h-11 px-6 rounded-full bg-[#1A1A1A] dark:bg-[#F4F4F6] text-white dark:text-[#111214] font-mono-tech text-xs uppercase tracking-wider cursor-pointer"
                >
                  Book This Transfer
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
