import React, { useState } from 'react';
import { ViewType, JournalArticle } from '../types';
import { JOURNAL_ARTICLES_DATA } from '../data/mockData';
import { Search, Clock, ArrowRight, UserCheck, X, Share2, BookOpen } from 'lucide-react';

interface JournalViewProps {
  onNavigate: (view: ViewType) => void;
  onOpenBooking: (serviceId?: string) => void;
  selectedArticleId: string | null;
  onSelectArticle: (articleId: string | null) => void;
}

export const JournalView: React.FC<JournalViewProps> = ({
  onNavigate,
  onOpenBooking,
  selectedArticleId,
  onSelectArticle,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const selectedArticle = JOURNAL_ARTICLES_DATA.find((a) => a.id === selectedArticleId);

  const categories = [
    { id: 'all', label: 'All Articles' },
    { id: 'Work & Stress', label: 'Work & Stress' },
    { id: 'Therapy & Counselling', label: 'Therapy 101' },
    { id: 'Sleep & Lifestyle', label: 'Sleep & Lifestyle' },
  ];

  const filteredArticles = JOURNAL_ARTICLES_DATA.filter((a) => {
    const matchesSearch =
      a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesCategory =
      selectedCategory === 'all' || a.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-0">
      
      {/* Header */}
      <section className="py-16 sm:py-20 border-b border-[#E8DFD0] bg-[#FCFAF6]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#A86C53]">
            The Praanawellcare Journal
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-[#24483A]">
            Perspectives on the Mind, Body & Living
          </h1>
          <p className="text-base text-[#5A645C] max-w-2xl mx-auto leading-relaxed">
            Thoughtful essays, clinical neurobiology explainers, and grounded frameworks for modern emotional health—authored and reviewed by licensed clinicians.
          </p>

          {/* Search */}
          <div className="pt-6 max-w-md mx-auto">
            <div className="relative">
              <Search className="w-4 h-4 text-[#5A645C] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles on burnout, sleep, first therapy session..."
                className="w-full bg-white border border-[#E8DFD0] rounded-xl pl-10 pr-4 py-3 text-xs text-[#303832] placeholder-[#5A645C]/60 focus:outline-none focus:border-[#24483A] shadow-xs"
              />
            </div>
          </div>

          {/* Categories */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                  selectedCategory === cat.id
                    ? 'bg-[#24483A] text-white shadow-xs'
                    : 'bg-white border border-[#E8DFD0] text-[#5A645C] hover:text-[#303832]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredArticles.map((article) => (
              <article
                key={article.id}
                onClick={() => onSelectArticle(article.id)}
                className="bg-[#FCFAF6] rounded-3xl border border-[#E8DFD0] overflow-hidden flex flex-col hover:border-[#24483A] hover:shadow-md cursor-pointer transition-all group"
              >
                <div className="aspect-16/9 bg-[#E8DFD0] overflow-hidden relative">
                  <img
                    src={article.featuredImage}
                    alt={article.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103"
                  />
                  <div className="absolute top-3 left-3 bg-[#F7F4EC]/90 backdrop-blur-xs text-[10px] font-semibold text-[#24483A] px-2.5 py-0.5 rounded">
                    {article.category}
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex items-center gap-2 text-[11px] text-[#5A645C]">
                      <span>{article.publishedDate}</span>
                      <span>·</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-[#A86C53]" />
                        <span>{article.readingTimeMinutes} min read</span>
                      </span>
                    </div>

                    <h2 className="font-serif text-2xl font-medium text-[#24483A] mt-2 group-hover:text-[#A86C53] transition-colors leading-snug">
                      {article.title}
                    </h2>
                    <p className="text-xs text-[#5A645C] mt-2 line-clamp-3 leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#E8DFD0] text-xs text-[#5A645C] flex items-center justify-between">
                    <div>
                      <span className="block text-[11px] text-[#303832] font-medium">By {article.author}</span>
                      <span className="text-[10px] text-[#5A645C]">Reviewed by {article.reviewedBy.split(',')[0]}</span>
                    </div>

                    <span className="text-[#24483A] font-semibold text-xs flex items-center gap-1">
                      <span>Read</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Full Article Reader Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-[#1A342A]/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#F7F4EC] rounded-3xl max-w-3xl w-full p-6 sm:p-10 shadow-2xl border border-[#E8DFD0] relative max-h-[90vh] overflow-y-auto">
            
            <button
              onClick={() => onSelectArticle(null)}
              className="absolute top-6 right-6 p-2 text-[#5A645C] hover:text-[#303832] rounded-lg transition-colors"
              aria-label="Close article"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Article Top Meta */}
            <div className="space-y-3 pb-6 border-b border-[#E8DFD0]">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#A86C53] uppercase tracking-wider">
                <span>{selectedArticle.category}</span>
                <span>·</span>
                <span>{selectedArticle.readingTimeMinutes} min read</span>
                <span>·</span>
                <span>{selectedArticle.publishedDate}</span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl font-medium text-[#24483A] leading-tight">
                {selectedArticle.title}
              </h1>

              {/* Verified Author & Reviewer Card */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 bg-white rounded-2xl border border-[#E8DFD0] text-xs">
                <div>
                  <span className="text-[#5A645C]">Author: </span>
                  <strong className="text-[#303832]">{selectedArticle.author}</strong> ({selectedArticle.authorTitle})
                </div>
                <div className="flex items-center gap-1.5 text-[#24483A]">
                  <UserCheck className="w-4 h-4 text-[#A8B8A0]" />
                  <span>
                    Clinically Reviewed by <strong>{selectedArticle.reviewedBy}</strong>
                  </span>
                </div>
              </div>
            </div>

            {/* Featured Image */}
            <div className="my-6 rounded-2xl overflow-hidden aspect-16/9 bg-[#E8DFD0]">
              <img
                src={selectedArticle.featuredImage}
                alt={selectedArticle.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Essay Prose */}
            <div className="prose prose-stone max-w-none text-xs sm:text-sm text-[#303832] leading-relaxed space-y-4 font-sans">
              {selectedArticle.content.split('\n\n').map((paragraph, idx) => {
                if (paragraph.startsWith('### ')) {
                  return (
                    <h3 key={idx} className="font-serif text-xl sm:text-2xl font-medium text-[#24483A] pt-4 mb-1">
                      {paragraph.replace('### ', '')}
                    </h3>
                  );
                }
                if (paragraph.startsWith('- ')) {
                  const items = paragraph.split('\n').filter(Boolean);
                  return (
                    <ul key={idx} className="space-y-1.5 list-disc list-inside text-[#5A645C]">
                      {items.map((it, i) => (
                        <li key={i}>{it.replace(/^- /, '')}</li>
                      ))}
                    </ul>
                  );
                }
                if (/^[0-9]\./.test(paragraph)) {
                  const items = paragraph.split('\n').filter(Boolean);
                  return (
                    <ol key={idx} className="space-y-1.5 list-decimal list-inside text-[#5A645C]">
                      {items.map((it, i) => (
                        <li key={i}>{it.replace(/^[0-9]\.\s*/, '')}</li>
                      ))}
                    </ol>
                  );
                }
                return (
                  <p key={idx} className="text-[#5A645C] leading-relaxed">
                    {paragraph.trim()}
                  </p>
                );
              })}
            </div>

            {/* Clinical Disclaimer Note */}
            <div className="mt-8 p-4 bg-[#E8DFD0]/40 rounded-2xl text-[11px] text-[#5A645C] leading-relaxed">
              <strong>Editorial Clinical Review Notice: </strong>
              This article was authored and peer-reviewed by registered mental health clinicians for general educational purposes. It does not replace individualized diagnostic assessment or psychiatric treatment.
            </div>

            {/* Bottom Actions */}
            <div className="mt-8 pt-6 border-t border-[#E8DFD0] flex flex-col sm:flex-row items-center justify-between gap-4">
              <button
                onClick={() => onSelectArticle(null)}
                className="text-xs text-[#5A645C] hover:text-[#303832]"
              >
                ← Back to Journal
              </button>

              <button
                onClick={() => {
                  onSelectArticle(null);
                  onOpenBooking();
                }}
                className="bg-[#24483A] hover:bg-[#1A342A] text-white px-6 py-3 rounded-xl text-xs font-semibold flex items-center gap-2 transition-colors shadow-sm"
              >
                <span>Discuss these themes with a therapist</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
