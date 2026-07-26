import React, { useState } from 'react';
import { NewsArticle } from '../types';
import { Newspaper, Pin, Calendar, User, ArrowRight, Search, Plus, Eye, X, Shield } from 'lucide-react';

interface NewsSectionProps {
  articles: NewsArticle[];
  isAdmin: boolean;
  onOpenAdminPanel: () => void;
  onOpenAdminLogin: () => void;
}

export const NewsSection: React.FC<NewsSectionProps> = ({
  articles,
  isAdmin,
  onOpenAdminPanel,
  onOpenAdminLogin,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeArticle, setActiveArticle] = useState<NewsArticle | null>(null);

  const categories = ['All', 'Announcement', 'Field Trip', 'Event', 'Achievement'];

  const filteredArticles = articles.filter((article) => {
    const matchesCategory =
      selectedCategory === 'All' || article.category === selectedCategory;
    const matchesSearch =
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.author.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const pinnedArticles = filteredArticles.filter((a) => a.isPinned);
  const regularArticles = filteredArticles.filter((a) => !a.isPinned);

  const getCategoryBadgeColor = (category: string) => {
    switch (category) {
      case 'Announcement':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'Field Trip':
        return 'bg-[#FF4A11]/10 text-[#FF4A11] border-[#FF4A11]/20';
      case 'Event':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Achievement':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <section id="news" className="py-20 bg-[#F8F9FA] border-b border-gray-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="text-left space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-gray-200 shadow-xs text-xs font-bold text-[#133A66]">
              <Newspaper className="w-4 h-4 text-[#FF4A11]" />
              <span>Official University & Club Bulletin</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#133A66] tracking-tight">
              Latest News & <span className="text-[#FF4A11]">Announcements</span>
            </h2>
            <p className="text-gray-600 text-base max-w-2xl">
              Stay updated with Econex Club events, field trip schedules, leadership awards, and economic student initiatives at UHBC.
            </p>
          </div>

          {/* Admin Action Buttons */}
          <div className="flex items-center gap-3 shrink-0">
            {isAdmin ? (
              <button
                onClick={onOpenAdminPanel}
                className="inline-flex items-center gap-2 bg-[#133A66] hover:bg-[#0e2a4a] text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-md transition-all cursor-pointer"
              >
                <Plus className="w-4 h-4 text-[#FF4A11]" />
                <span>Publish & Manage News</span>
              </button>
            ) : (
              <button
                onClick={onOpenAdminLogin}
                className="inline-flex items-center gap-2 bg-white hover:bg-gray-50 text-[#133A66] border border-gray-300 px-4 py-2 rounded-xl font-semibold text-xs transition-all cursor-pointer shadow-xs"
              >
                <Shield className="w-3.5 h-3.5 text-[#FF4A11]" />
                <span>Admin Login</span>
              </button>
            )}
          </div>
        </div>

        {/* Search & Category Filter Controls */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200 mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 no-scrollbar">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                    active
                      ? 'bg-[#133A66] text-white shadow-sm'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search news & updates..."
              className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs focus:outline-hidden focus:border-[#133A66] focus:bg-white transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Pinned News Highlight Banner */}
        {pinnedArticles.length > 0 && (
          <div className="mb-10 space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold text-[#FF4A11] uppercase tracking-wider">
              <Pin className="w-4 h-4 rotate-45" />
              <span>Pinned Announcement</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-1 gap-6">
              {pinnedArticles.map((article) => (
                <div
                  key={article.id}
                  className="bg-white rounded-3xl border-2 border-[#133A66]/20 shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-12 text-left relative group transition-all duration-300 hover:border-[#133A66]"
                >
                  {article.imageUrl && (
                    <div className="md:col-span-5 relative h-64 md:h-auto overflow-hidden">
                      <img
                        src={article.imageUrl}
                        alt={article.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-4 left-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold border shadow-xs ${getCategoryBadgeColor(article.category)}`}>
                          {article.category}
                        </span>
                      </div>
                    </div>
                  )}

                  <div className={`${article.imageUrl ? 'md:col-span-7' : 'md:col-span-12'} p-6 md:p-8 flex flex-col justify-between space-y-4`}>
                    <div className="space-y-3">
                      <div className="flex items-center gap-4 text-xs text-gray-500 font-semibold">
                        <span className="flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-[#FF4A11]" />
                          {article.date}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <User className="w-3.5 h-3.5 text-[#133A66]" />
                          {article.author}
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-extrabold text-[#133A66] leading-snug group-hover:text-[#FF4A11] transition-colors">
                        {article.title}
                      </h3>

                      <p className="text-gray-600 text-sm leading-relaxed">
                        {article.summary}
                      </p>
                    </div>

                    <div className="pt-2 flex items-center justify-between border-t border-gray-100">
                      <button
                        onClick={() => setActiveArticle(article)}
                        className="inline-flex items-center gap-2 text-[#133A66] font-extrabold text-sm hover:text-[#FF4A11] transition-colors cursor-pointer"
                      >
                        <span>Read Full Announcement</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>

                      {isAdmin && (
                        <button
                          onClick={onOpenAdminPanel}
                          className="text-xs text-gray-400 hover:text-[#133A66] underline cursor-pointer"
                        >
                          Edit in Admin Panel
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* News Article Grid */}
        {regularArticles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
            {regularArticles.map((article) => (
              <div
                key={article.id}
                className="bg-white rounded-3xl border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between overflow-hidden group"
              >
                {article.imageUrl ? (
                  <div className="h-48 relative overflow-hidden bg-gray-100">
                    <img
                      src={article.imageUrl}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3">
                      <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold border ${getCategoryBadgeColor(article.category)}`}>
                        {article.category}
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="p-4 pb-0">
                    <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold border ${getCategoryBadgeColor(article.category)}`}>
                      {article.category}
                    </span>
                  </div>
                )}

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between text-[11px] text-gray-500 font-medium">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-[#FF4A11]" />
                        {article.date}
                      </span>
                      <span>{article.author}</span>
                    </div>

                    <h3 className="text-base font-bold text-[#133A66] group-hover:text-[#FF4A11] transition-colors leading-snug line-clamp-2">
                      {article.title}
                    </h3>

                    <p className="text-gray-600 text-xs leading-relaxed line-clamp-3">
                      {article.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                    <button
                      onClick={() => setActiveArticle(article)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#133A66] hover:text-[#FF4A11] transition-colors cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Read Story</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          pinnedArticles.length === 0 && (
            <div className="bg-white rounded-2xl p-12 text-center border border-gray-200">
              <Newspaper className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-gray-700">No News Found</h3>
              <p className="text-xs text-gray-500 mt-1">
                Try adjusting your search query or selecting a different category tab.
              </p>
            </div>
          )
        )}

      </div>

      {/* Article Full Detail Modal */}
      {activeArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-200 text-left p-6 sm:p-8 relative space-y-6">
            
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-gray-100 pb-4">
              <div>
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold border mb-2 ${getCategoryBadgeColor(activeArticle.category)}`}>
                  {activeArticle.category}
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-[#133A66] leading-tight">
                  {activeArticle.title}
                </h3>
                <div className="flex items-center gap-4 text-xs text-gray-500 font-semibold mt-2">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-[#FF4A11]" />
                    {activeArticle.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <User className="w-3.5 h-3.5 text-[#133A66]" />
                    {activeArticle.author}
                  </span>
                </div>
              </div>

              <button
                onClick={() => setActiveArticle(null)}
                className="p-2 rounded-full hover:bg-gray-100 text-gray-500 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Article Image */}
            {activeArticle.imageUrl && (
              <div className="rounded-2xl overflow-hidden h-64 bg-gray-100">
                <img
                  src={activeArticle.imageUrl}
                  alt={activeArticle.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            {/* Article Body */}
            <div className="space-y-4 text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">
              <p className="font-semibold text-base text-gray-900 border-l-4 border-[#FF4A11] pl-4 italic py-1 bg-gray-50 rounded-r-lg">
                {activeArticle.summary}
              </p>
              <div>{activeArticle.content}</div>
            </div>

            {/* Modal Footer */}
            <div className="pt-4 border-t border-gray-100 flex justify-end">
              <button
                onClick={() => setActiveArticle(null)}
                className="bg-[#133A66] hover:bg-[#0e2a4a] text-white px-6 py-2.5 rounded-xl font-bold text-xs transition-colors cursor-pointer"
              >
                Close Article
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
