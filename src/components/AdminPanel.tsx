import React, { useState } from 'react';
import { NewsArticle, JoinFormData, ClubLeader, SiteContent } from '../types';
import {
  Shield,
  Plus,
  Trash2,
  Edit3,
  Pin,
  Check,
  X,
  Newspaper,
  Users,
  Search,
  User,
  LogOut,
  FileText,
  Printer,
  Globe,
  Save,
  CheckCircle2,
  Sparkles
} from 'lucide-react';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
  // Dynamic CMS Site Content
  siteContent?: SiteContent;
  onSaveSiteContent: (updated: SiteContent) => Promise<void>;
  // Leaders
  leaders?: ClubLeader[];
  onAddLeader: (leader: Omit<ClubLeader, 'id'>) => Promise<void>;
  onUpdateLeader: (leader: ClubLeader) => Promise<void>;
  onDeleteLeader: (id: string) => Promise<void>;
  // News Articles
  articles?: NewsArticle[];
  onAddArticle: (article: Omit<NewsArticle, 'id' | 'createdAt'>) => Promise<void>;
  onUpdateArticle: (article: NewsArticle) => Promise<void>;
  onDeleteArticle: (id: string) => Promise<void>;
  onTogglePin: (id: string) => Promise<void>;
  // Join Applications
  joinSubmissions?: JoinFormData[];
  onUpdateSubmissionStatus: (id: string, status: 'Pending' | 'Approved' | 'Rejected') => Promise<void>;
  onDeleteSubmission: (id: string) => Promise<void>;
  // Print Modal Handler
  onSelectApplicationForPrint: (application: JoinFormData) => void;
  onLogout: () => void;
}

const defaultSiteContent: SiteContent = {
  heroTitle: "Empowering Youth, Inspiring Economic Leadership",
  heroSubtitle: "Welcome to ECONEX CLUB at Hassiba Ben Bouali University (UHBC). We foster student excellence through academic debates, leadership development, economic intelligence, and pedagogical field trips.",
  heroBadge: "Hassiba Ben Bouali University of Chlef",
  aboutHeading: "Empowering the Next Generation of Algerian Economists & Leaders",
  aboutStory: "Founded by passionate students at Hassiba Ben Bouali University in Chlef, Econex Club serves as a bridge between academic learning and real-world economic practice.",
  aboutMission: "At Econex Club, we believe that academic excellence shines brightest when coupled with practical exposure, collaborative dialogues, and leadership development.",
  contactEmail: "econex.club@univ-chlef.dz",
  contactPhone: "+213 (0) 27 72 10 10",
  contactAddress: "Hassiba Ben Bouali University (UHBC), Hay Es-Salem, BP 78C, Chlef 02000, Algeria",
  facebookUrl: "https://facebook.com/econex.uhbc",
  linkedinUrl: "https://linkedin.com/company/econex-club",
  instagramUrl: "https://instagram.com/econex_uhbc",
};

export const AdminPanel: React.FC<AdminPanelProps> = ({
  isOpen,
  onClose,
  siteContent,
  onSaveSiteContent,
  leaders = [],
  onAddLeader,
  onUpdateLeader,
  onDeleteLeader,
  articles = [],
  onAddArticle,
  onUpdateArticle,
  onDeleteArticle,
  onTogglePin,
  joinSubmissions = [],
  onUpdateSubmissionStatus,
  onDeleteSubmission,
  onSelectApplicationForPrint,
  onLogout,
}) => {
  const [activeTab, setActiveTab] = useState<'cms' | 'leaders' | 'applicants' | 'news'>('cms');

  // Safe CMS Form State with fallbacks
  const [cmsForm, setCmsForm] = useState<SiteContent>(() => ({
    ...defaultSiteContent,
    ...(siteContent || {}),
  }));
  const [cmsSaving, setCmsSaving] = useState(false);
  const [cmsSuccess, setCmsSuccess] = useState(false);

  // Leader Form State
  const [isLeaderModalOpen, setIsLeaderModalOpen] = useState(false);
  const [editingLeader, setEditingLeader] = useState<ClubLeader | null>(null);
  const [leaderName, setLeaderName] = useState('');
  const [leaderRole, setLeaderRole] = useState('');
  const [leaderDepartment, setLeaderDepartment] = useState('');
  const [leaderYear, setLeaderYear] = useState('');
  const [leaderBio, setLeaderBio] = useState('');
  const [leaderImage, setLeaderImage] = useState('');
  const [leaderEmail, setLeaderEmail] = useState('');
  const [leaderLinkedin, setLeaderLinkedin] = useState('');
  const [leaderIsFacultyAdvisor, setLeaderIsFacultyAdvisor] = useState(false);

  // News Article Form State
  const [isArticleModalOpen, setIsArticleModalOpen] = useState(false);
  const [editingArticle, setEditingArticle] = useState<NewsArticle | null>(null);
  const [formTitle, setFormTitle] = useState('');
  const [formCategory, setFormCategory] = useState<'Announcement' | 'Event' | 'Achievement' | 'Field Trip'>('Announcement');
  const [formDate, setFormDate] = useState(new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }));
  const [formAuthor, setFormAuthor] = useState('Econex Admin');
  const [formSummary, setFormSummary] = useState('');
  const [formContent, setFormContent] = useState('');
  const [formImageUrl, setFormImageUrl] = useState('');
  const [formIsPinned, setFormIsPinned] = useState(false);

  // Applicants filter/search
  const [applicantSearch, setApplicantSearch] = useState('');
  const [applicantStatusFilter, setApplicantStatusFilter] = useState<'All' | 'Pending' | 'Approved' | 'Rejected'>('All');

  // Sync state if siteContent prop changes
  React.useEffect(() => {
    if (siteContent) {
      setCmsForm({
        ...defaultSiteContent,
        ...siteContent,
      });
    }
  }, [siteContent]);

  if (!isOpen) return null;

  // Handle CMS Save
  const handleSaveCMS = async (e: React.FormEvent) => {
    e.preventDefault();
    setCmsSaving(true);
    try {
      await onSaveSiteContent(cmsForm);
      setCmsSuccess(true);
      setTimeout(() => setCmsSuccess(false), 3000);
    } catch (err) {
      console.error("Failed to save CMS content", err);
    } finally {
      setCmsSaving(false);
    }
  };

  // Open Add Leader Modal
  const handleOpenAddLeader = () => {
    setEditingLeader(null);
    setLeaderName('');
    setLeaderRole('');
    setLeaderDepartment('Economics & Commercial Sciences');
    setLeaderYear('M1 (Master 1st Year)');
    setLeaderBio('');
    setLeaderImage('https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80');
    setLeaderEmail('');
    setLeaderLinkedin('');
    setLeaderIsFacultyAdvisor(false);
    setIsLeaderModalOpen(true);
  };

  // Open Edit Leader Modal
  const handleOpenEditLeader = (leader: ClubLeader) => {
    setEditingLeader(leader);
    setLeaderName(leader.name || '');
    setLeaderRole(leader.role || '');
    setLeaderDepartment(leader.department || '');
    setLeaderYear(leader.year || '');
    setLeaderBio(leader.bio || '');
    setLeaderImage(leader.image || '');
    setLeaderEmail(leader.email || '');
    setLeaderLinkedin(leader.linkedin || '');
    setLeaderIsFacultyAdvisor(Boolean(leader.isFacultyAdvisor));
    setIsLeaderModalOpen(true);
  };

  // Submit Leader Form
  const handleSaveLeader = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!leaderName.trim() || !leaderRole.trim()) return;

    if (editingLeader) {
      await onUpdateLeader({
        ...editingLeader,
        name: leaderName,
        role: leaderRole,
        department: leaderDepartment,
        year: leaderYear || undefined,
        bio: leaderBio,
        image: leaderImage || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
        email: leaderEmail || undefined,
        linkedin: leaderLinkedin || undefined,
        isFacultyAdvisor: leaderIsFacultyAdvisor,
      });
    } else {
      await onAddLeader({
        name: leaderName,
        role: leaderRole,
        department: leaderDepartment,
        year: leaderYear || undefined,
        bio: leaderBio,
        image: leaderImage || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
        email: leaderEmail || undefined,
        linkedin: leaderLinkedin || undefined,
        isFacultyAdvisor: leaderIsFacultyAdvisor,
      });
    }

    setIsLeaderModalOpen(false);
  };

  // Open News Form
  const handleOpenAddArticle = () => {
    setEditingArticle(null);
    setFormTitle('');
    setFormCategory('Announcement');
    setFormDate(new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }));
    setFormAuthor('Econex Admin');
    setFormSummary('');
    setFormContent('');
    setFormImageUrl('https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=800&q=80');
    setFormIsPinned(false);
    setIsArticleModalOpen(true);
  };

  const handleOpenEditArticle = (art: NewsArticle) => {
    setEditingArticle(art);
    setFormTitle(art.title || '');
    setFormCategory(art.category || 'Announcement');
    setFormDate(art.date || '');
    setFormAuthor(art.author || 'Econex Admin');
    setFormSummary(art.summary || '');
    setFormContent(art.content || '');
    setFormImageUrl(art.imageUrl || '');
    setFormIsPinned(Boolean(art.isPinned));
    setIsArticleModalOpen(true);
  };

  const handleSaveArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim() || !formSummary.trim() || !formContent.trim()) return;

    if (editingArticle) {
      await onUpdateArticle({
        ...editingArticle,
        title: formTitle,
        category: formCategory,
        date: formDate,
        author: formAuthor,
        summary: formSummary,
        content: formContent,
        imageUrl: formImageUrl || undefined,
        isPinned: formIsPinned,
      });
    } else {
      await onAddArticle({
        title: formTitle,
        category: formCategory,
        date: formDate,
        author: formAuthor,
        summary: formSummary,
        content: formContent,
        imageUrl: formImageUrl || undefined,
        isPinned: formIsPinned,
      });
    }

    setIsArticleModalOpen(false);
  };

  // Safe Filtered Applicants
  const filteredApplicants = (joinSubmissions || []).filter((app) => {
    if (!app) return false;
    const nameStr = (app.fullName || `${app.firstName || ''} ${app.lastName || ''}`).toLowerCase();
    const idStr = (app.universityId || '').toLowerCase();
    const deptStr = (app.department || '').toLowerCase();
    const searchStr = (applicantSearch || '').toLowerCase();

    const matchesSearch =
      nameStr.includes(searchStr) ||
      idStr.includes(searchStr) ||
      deptStr.includes(searchStr);

    const matchesStatus =
      applicantStatusFilter === 'All' || app.status === applicantStatusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6 bg-black/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white text-slate-900 rounded-3xl max-w-5xl w-full max-h-[92vh] overflow-hidden shadow-2xl border border-slate-200 flex flex-col text-left">
        
        {/* PANEL HEADER */}
        <div className="bg-[#133A66] text-white p-5 sm:p-6 flex items-center justify-between shrink-0 border-b border-[#133A66]/40">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-[#FF4A11] border border-white/10">
              <Shield className="w-6 h-6 text-[#FF4A11]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-extrabold text-white">Econex Admin Control Center</h2>
                <span className="px-2 py-0.5 rounded-md bg-[#FF4A11] text-white text-[10px] font-bold">
                  UHBC Admin
                </span>
              </div>
              <p className="text-xs text-slate-200 mt-0.5">
                Full dynamic control over website content, board leaders, printable join requests, and news articles
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onLogout}
              title="Sign Out Admin Session"
              className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-slate-200 hover:text-white text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Logout</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-2 text-slate-200 hover:text-white hover:bg-white/10 rounded-xl transition-colors cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* TABS NAVIGATION */}
        <div className="bg-slate-100 border-b border-slate-200 px-6 py-3 flex items-center justify-between shrink-0 flex-wrap gap-2">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
            <button
              type="button"
              onClick={() => setActiveTab('cms')}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
                activeTab === 'cms'
                  ? 'bg-[#133A66] text-white shadow-xs border border-[#133A66]'
                  : 'bg-white text-slate-800 hover:bg-slate-200 border border-slate-300'
              }`}
            >
              <Globe className="w-4 h-4 text-[#FF4A11]" />
              <span>CMS Content</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('leaders')}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
                activeTab === 'leaders'
                  ? 'bg-[#133A66] text-white shadow-xs border border-[#133A66]'
                  : 'bg-white text-slate-800 hover:bg-slate-200 border border-slate-300'
              }`}
            >
              <Users className="w-4 h-4 text-[#FF4A11]" />
              <span>Our Leaders ({(leaders || []).length})</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('applicants')}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
                activeTab === 'applicants'
                  ? 'bg-[#133A66] text-white shadow-xs border border-[#133A66]'
                  : 'bg-white text-slate-800 hover:bg-slate-200 border border-slate-300'
              }`}
            >
              <FileText className="w-4 h-4 text-[#FF4A11]" />
              <span>Join Requests ({(joinSubmissions || []).length})</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('news')}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
                activeTab === 'news'
                  ? 'bg-[#133A66] text-white shadow-xs border border-[#133A66]'
                  : 'bg-white text-slate-800 hover:bg-slate-200 border border-slate-300'
              }`}
            >
              <Newspaper className="w-4 h-4 text-[#FF4A11]" />
              <span>News Bulletin ({(articles || []).length})</span>
            </button>
          </div>

          {/* Action Button depending on Tab */}
          {activeTab === 'leaders' && (
            <button
              type="button"
              onClick={handleOpenAddLeader}
              className="bg-[#FF4A11] hover:bg-[#e03e09] text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-xs transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>+ Add Leader</span>
            </button>
          )}

          {activeTab === 'news' && (
            <button
              type="button"
              onClick={handleOpenAddArticle}
              className="bg-[#FF4A11] hover:bg-[#e03e09] text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-xs transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>+ Publish Article</span>
            </button>
          )}
        </div>

        {/* BODY AREA */}
        <div className="flex-1 overflow-y-auto p-6 bg-slate-50 text-slate-900">
          
          {/* ==================================================== */}
          {/* TAB 1: CMS DYNAMIC CONTENT EDITOR                    */}
          {/* ==================================================== */}
          {activeTab === 'cms' && (
            <form onSubmit={handleSaveCMS} className="space-y-6 max-w-3xl mx-auto text-slate-900">
              <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                <div>
                  <h3 className="text-lg font-extrabold text-[#133A66]">
                    Dynamic Site Content Management (CMS)
                  </h3>
                  <p className="text-xs text-slate-600">
                    Edit the texts and contact information displayed on the Econex Club website.
                  </p>
                </div>

                {cmsSuccess && (
                  <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-300 animate-in fade-in">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Saved & Updated Live!</span>
                  </div>
                )}
              </div>

              {/* HERO SECTION CMS */}
              <div className="space-y-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
                <h4 className="text-xs font-extrabold text-[#133A66] uppercase tracking-wider flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#FF4A11]" />
                  <span>Hero Section Texts</span>
                </h4>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Hero Badge Text</label>
                  <input
                    type="text"
                    required
                    value={cmsForm?.heroBadge ?? ''}
                    onChange={(e) => setCmsForm({ ...(cmsForm || defaultSiteContent), heroBadge: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#133A66]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Hero Title Heading</label>
                  <input
                    type="text"
                    required
                    value={cmsForm?.heroTitle ?? ''}
                    onChange={(e) => setCmsForm({ ...(cmsForm || defaultSiteContent), heroTitle: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-[#133A66]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Hero Subtitle Paragraph</label>
                  <textarea
                    rows={3}
                    required
                    value={cmsForm?.heroSubtitle ?? ''}
                    onChange={(e) => setCmsForm({ ...(cmsForm || defaultSiteContent), heroSubtitle: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#133A66] resize-none"
                  />
                </div>
              </div>

              {/* ABOUT SECTION CMS */}
              <div className="space-y-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
                <h4 className="text-xs font-extrabold text-[#133A66] uppercase tracking-wider flex items-center gap-2">
                  <Globe className="w-4 h-4 text-[#FF4A11]" />
                  <span>About Us Section Texts</span>
                </h4>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">About Us Main Heading</label>
                  <input
                    type="text"
                    required
                    value={cmsForm?.aboutHeading ?? ''}
                    onChange={(e) => setCmsForm({ ...(cmsForm || defaultSiteContent), aboutHeading: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#133A66]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">About Club Overview Story</label>
                  <textarea
                    rows={3}
                    required
                    value={cmsForm?.aboutStory ?? ''}
                    onChange={(e) => setCmsForm({ ...(cmsForm || defaultSiteContent), aboutStory: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#133A66] resize-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Mission Statement</label>
                  <textarea
                    rows={3}
                    required
                    value={cmsForm?.aboutMission ?? ''}
                    onChange={(e) => setCmsForm({ ...(cmsForm || defaultSiteContent), aboutMission: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#133A66] resize-none"
                  />
                </div>
              </div>

              {/* CONTACT & SOCIAL CMS */}
              <div className="space-y-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
                <h4 className="text-xs font-extrabold text-[#133A66] uppercase tracking-wider flex items-center gap-2">
                  <User className="w-4 h-4 text-[#FF4A11]" />
                  <span>Contact Info & Social Links</span>
                </h4>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Contact Email</label>
                    <input
                      type="email"
                      required
                      value={cmsForm?.contactEmail ?? ''}
                      onChange={(e) => setCmsForm({ ...(cmsForm || defaultSiteContent), contactEmail: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 text-xs font-medium"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Contact Phone Number</label>
                    <input
                      type="text"
                      required
                      value={cmsForm?.contactPhone ?? ''}
                      onChange={(e) => setCmsForm({ ...(cmsForm || defaultSiteContent), contactPhone: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 text-xs font-medium"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">UHBC Campus Physical Address</label>
                  <input
                    type="text"
                    required
                    value={cmsForm?.contactAddress ?? ''}
                    onChange={(e) => setCmsForm({ ...(cmsForm || defaultSiteContent), contactAddress: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 text-xs font-medium"
                  />
                </div>

                <div className="grid sm:grid-cols-3 gap-3 pt-2">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">Facebook URL</label>
                    <input
                      type="url"
                      value={cmsForm?.facebookUrl ?? ''}
                      onChange={(e) => setCmsForm({ ...(cmsForm || defaultSiteContent), facebookUrl: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-slate-900 text-xs font-medium"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">LinkedIn URL</label>
                    <input
                      type="url"
                      value={cmsForm?.linkedinUrl ?? ''}
                      onChange={(e) => setCmsForm({ ...(cmsForm || defaultSiteContent), linkedinUrl: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-slate-900 text-xs font-medium"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">Instagram URL</label>
                    <input
                      type="url"
                      value={cmsForm?.instagramUrl ?? ''}
                      onChange={(e) => setCmsForm({ ...(cmsForm || defaultSiteContent), instagramUrl: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-slate-900 text-xs font-medium"
                    />
                  </div>
                </div>
              </div>

              {/* SAVE BUTTON */}
              <div className="pt-2 flex justify-end">
                <button
                  type="submit"
                  disabled={cmsSaving}
                  className="bg-[#FF4A11] hover:bg-[#e03e09] text-white px-8 py-3.5 rounded-xl font-bold text-sm shadow-md flex items-center gap-2 cursor-pointer transition-all"
                >
                  <Save className="w-5 h-5" />
                  <span>{cmsSaving ? 'Saving Changes...' : 'Save & Publish CMS Content'}</span>
                </button>
              </div>
            </form>
          )}

          {/* ==================================================== */}
          {/* TAB 2: BOARD MEMBERS & LEADERS CRUD                  */}
          {/* ==================================================== */}
          {activeTab === 'leaders' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-extrabold text-[#133A66]">
                    Club Executive Bureau & Faculty Advisors
                  </h3>
                  <p className="text-xs text-slate-600">
                    Add, edit, or remove board members appearing in the "Our Leaders" section.
                  </p>
                </div>
              </div>

              {(leaders || []).length === 0 ? (
                <div className="p-12 text-center bg-white rounded-2xl border border-dashed border-slate-300">
                  <Users className="w-10 h-10 text-slate-400 mx-auto mb-2" />
                  <p className="font-bold text-slate-700">No Club Leaders Added Yet</p>
                  <button
                    type="button"
                    onClick={handleOpenAddLeader}
                    className="mt-3 inline-flex items-center gap-1.5 px-4 py-2 bg-[#FF4A11] text-white rounded-xl text-xs font-bold cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add First Leader</span>
                  </button>
                </div>
              ) : (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {(leaders || []).map((leader) => (
                    <div
                      key={leader.id}
                      className={`p-4 rounded-2xl border bg-white flex flex-col justify-between space-y-3 relative text-slate-900 ${
                        leader.isFacultyAdvisor
                          ? 'border-[#FF4A11]/30 bg-orange-50/30'
                          : 'border-slate-200'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <img
                          src={leader.image || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80'}
                          alt={leader.name || 'Leader'}
                          className="w-14 h-14 rounded-xl object-cover shrink-0 bg-slate-100"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5">
                            <h4 className="font-extrabold text-sm text-[#133A66] truncate">
                              {leader.name || 'Unnamed Leader'}
                            </h4>
                            {leader.isFacultyAdvisor && (
                              <span className="p-0.5 rounded bg-[#FF4A11] text-white text-[9px] font-bold">
                                Advisor
                              </span>
                            )}
                          </div>
                          <p className="text-xs font-bold text-[#FF4A11] truncate">{leader.role || 'Board Member'}</p>
                          <p className="text-[11px] text-slate-500 truncate">{leader.department || 'UHBC'}</p>
                        </div>
                      </div>

                      <p className="text-xs text-slate-600 line-clamp-2">{leader.bio || 'No bio provided.'}</p>

                      <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                        <span className="text-[11px] font-semibold text-slate-500 truncate max-w-[140px]">
                          {leader.email || 'UHBC Leader'}
                        </span>

                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => handleOpenEditLeader(leader)}
                            title="Edit Leader"
                            className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-[#133A66] transition-colors cursor-pointer"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              if (confirm(`Are you sure you want to remove ${leader.name}?`)) {
                                onDeleteLeader(leader.id);
                              }
                            }}
                            title="Delete Leader"
                            className="p-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ==================================================== */}
          {/* TAB 3: STUDENT JOIN REQUESTS & PRINTABLE APPLICATIONS */}
          {/* ==================================================== */}
          {activeTab === 'applicants' && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-extrabold text-[#133A66]">
                    Student Membership Applications & Printable Forms
                  </h3>
                  <p className="text-xs text-slate-600">
                    Review join requests and click "Print Official Application" to generate an A4 printable document.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-slate-700">Filter Status:</span>
                  <select
                    value={applicantStatusFilter}
                    onChange={(e: any) => setApplicantStatusFilter(e.target.value)}
                    className="px-3 py-1.5 rounded-xl border border-slate-300 text-xs font-bold bg-white text-slate-900 focus:outline-none"
                  >
                    <option value="All">All Requests ({(joinSubmissions || []).length})</option>
                    <option value="Pending">Pending</option>
                    <option value="Approved">Approved</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </div>
              </div>

              {/* Search Bar */}
              <div className="relative max-w-md">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={applicantSearch}
                  onChange={(e) => setApplicantSearch(e.target.value)}
                  placeholder="Search by student name, ID card number, faculty..."
                  className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-300 rounded-xl text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#133A66]"
                />
              </div>

              {filteredApplicants.length === 0 ? (
                <div className="p-12 text-center bg-white rounded-2xl border border-dashed border-slate-300">
                  <Users className="w-10 h-10 text-slate-400 mx-auto mb-2" />
                  <p className="font-bold text-slate-700">No Join Applications Found</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredApplicants.map((app) => (
                    <div
                      key={app.id || app.universityId}
                      className="p-4 rounded-2xl border border-slate-200 bg-white hover:border-[#133A66] transition-all space-y-3 text-slate-900"
                    >
                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <h4 className="font-extrabold text-base text-[#133A66]">
                              {app.fullName || `${app.firstName || ''} ${app.lastName || ''}`.trim() || 'Student Applicant'}
                            </h4>
                            <span className="px-2 py-0.5 rounded-md bg-[#133A66]/10 text-[#133A66] text-[10px] font-mono font-bold">
                              UHBC ID: {app.universityId || 'N/A'}
                            </span>
                            <span
                              className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                                app.status === 'Approved'
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : app.status === 'Rejected'
                                  ? 'bg-red-100 text-red-800'
                                  : 'bg-amber-100 text-amber-800'
                              }`}
                            >
                              {app.status || 'Pending'}
                            </span>
                          </div>
                          <p className="text-xs text-slate-600 mt-0.5">
                            {app.department || 'Economics'} • {app.academicYear || 'UHBC'}
                          </p>
                        </div>

                        {/* ACTION BUTTONS */}
                        <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                          {/* PRINT APPLICATION BUTTON */}
                          <button
                            type="button"
                            onClick={() => onSelectApplicationForPrint(app)}
                            className="bg-[#133A66] hover:bg-[#0e2a4a] text-white px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
                          >
                            <Printer className="w-3.5 h-3.5 text-[#FF4A11]" />
                            <span>Print / PDF Application</span>
                          </button>

                          {/* Status buttons */}
                          {app.id && (
                            <>
                              <button
                                type="button"
                                onClick={() => onUpdateSubmissionStatus(app.id!, 'Approved')}
                                title="Approve Request"
                                className="p-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 transition-colors cursor-pointer"
                              >
                                <Check className="w-4 h-4" />
                              </button>
                              <button
                                type="button"
                                onClick={() => onUpdateSubmissionStatus(app.id!, 'Rejected')}
                                title="Reject Request"
                                className="p-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-700 transition-colors cursor-pointer"
                              >
                                <X className="w-4 h-4" />
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  if (confirm(`Delete application for ${app.fullName || 'student'}?`)) {
                                    onDeleteSubmission(app.id!);
                                  }
                                }}
                                title="Delete Request"
                                className="p-1.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 transition-colors cursor-pointer"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </>
                          )}
                        </div>
                      </div>

                      <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-700 space-y-1">
                        <div className="flex flex-wrap gap-4 text-slate-600 font-medium">
                          <span>📧 {app.email || 'No email'}</span>
                          <span>📞 {app.phone || 'No phone'}</span>
                          {app.submittedAt && (
                            <span className="text-slate-500">
                              📅 Submitted: {
                                (() => {
                                  try {
                                    const d = new Date(app.submittedAt);
                                    return isNaN(d.getTime()) ? app.submittedAt : d.toLocaleDateString();
                                  } catch {
                                    return app.submittedAt;
                                  }
                                })()
                              }
                            </span>
                          )}
                        </div>
                        {app.motivation && (
                          <p className="pt-2 border-t border-slate-200 text-slate-700 italic">
                            "{app.motivation}"
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ==================================================== */}
          {/* TAB 4: NEWS & BULLETIN                               */}
          {/* ==================================================== */}
          {activeTab === 'news' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-extrabold text-[#133A66]">
                    Club Announcements & News Articles
                  </h3>
                  <p className="text-xs text-slate-600">
                    Publish updates, field trip recaps, and upcoming student dialogue schedules.
                  </p>
                </div>
              </div>

              {(articles || []).length === 0 ? (
                <div className="p-12 text-center bg-white rounded-2xl border border-dashed border-slate-300">
                  <Newspaper className="w-10 h-10 text-slate-400 mx-auto mb-2" />
                  <p className="font-bold text-slate-700">No News Articles Published Yet</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {(articles || []).map((article) => (
                    <div
                      key={article.id}
                      className="p-4 rounded-2xl border border-slate-200 hover:border-[#133A66] transition-all bg-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-slate-900"
                    >
                      <div className="flex items-start gap-3 flex-1">
                        {article.imageUrl ? (
                          <img
                            src={article.imageUrl}
                            alt={article.title}
                            className="w-16 h-16 rounded-xl object-cover shrink-0 bg-slate-100"
                          />
                        ) : (
                          <div className="w-16 h-16 rounded-xl bg-[#133A66]/10 flex items-center justify-center text-[#133A66] shrink-0">
                            <FileText className="w-6 h-6 text-[#133A66]" />
                          </div>
                        )}

                        <div className="space-y-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-800 text-[10px] font-bold border border-slate-200">
                              {article.category || 'Announcement'}
                            </span>
                            {article.isPinned && (
                              <span className="px-2 py-0.5 rounded-md bg-[#FF4A11]/10 text-[#FF4A11] text-[10px] font-bold border border-[#FF4A11]/20 flex items-center gap-1">
                                <Pin className="w-3 h-3 rotate-45" />
                                Pinned
                              </span>
                            )}
                            <span className="text-[11px] text-slate-500">• {article.date}</span>
                          </div>

                          <h4 className="font-extrabold text-sm text-[#133A66]">
                            {article.title}
                          </h4>
                          <p className="text-xs text-slate-600 line-clamp-1">{article.summary}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                        <button
                          type="button"
                          onClick={() => onTogglePin(article.id)}
                          title={article.isPinned ? 'Unpin' : 'Pin to top'}
                          className={`p-2 rounded-xl border text-xs font-semibold cursor-pointer ${
                            article.isPinned
                              ? 'bg-[#FF4A11] text-white border-[#FF4A11]'
                              : 'bg-slate-50 text-slate-700 border-slate-200'
                          }`}
                        >
                          <Pin className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleOpenEditArticle(article)}
                          title="Edit Article"
                          className="p-2 rounded-xl bg-slate-50 text-[#133A66] border border-slate-200 cursor-pointer"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            if (confirm(`Delete "${article.title}"?`)) {
                              onDeleteArticle(article.id);
                            }
                          }}
                          title="Delete Article"
                          className="p-2 rounded-xl bg-red-50 text-red-600 border border-red-200 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

        </div>

      </div>

      {/* MODAL FOR ADDING / EDITING LEADERS */}
      {isLeaderModalOpen && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs">
          <div className="bg-white text-slate-900 rounded-3xl max-w-lg w-full p-6 space-y-4 shadow-2xl relative border border-slate-200">
            <button
              type="button"
              onClick={() => setIsLeaderModalOpen(false)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-xl font-extrabold text-[#133A66]">
              {editingLeader ? 'Edit Board Leader' : 'Add New Club Leader'}
            </h3>

            <form onSubmit={handleSaveLeader} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={leaderName}
                    onChange={(e) => setLeaderName(e.target.value)}
                    placeholder="e.g. Issam Rachedi"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-slate-900 text-xs font-medium focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Role / Position *</label>
                  <input
                    type="text"
                    required
                    value={leaderRole}
                    onChange={(e) => setLeaderRole(e.target.value)}
                    placeholder="e.g. Club President"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-slate-900 text-xs font-medium focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Department / Faculty</label>
                  <input
                    type="text"
                    value={leaderDepartment}
                    onChange={(e) => setLeaderDepartment(e.target.value)}
                    placeholder="Economics & Commercial Sciences"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-slate-900 text-xs font-medium focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Academic Year</label>
                  <input
                    type="text"
                    value={leaderYear}
                    onChange={(e) => setLeaderYear(e.target.value)}
                    placeholder="M2 (Master 2nd Year)"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-slate-900 text-xs font-medium focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Profile Photo Image URL</label>
                <input
                  type="url"
                  value={leaderImage}
                  onChange={(e) => setLeaderImage(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-slate-900 text-xs font-medium focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Short Biography</label>
                <textarea
                  rows={3}
                  value={leaderBio}
                  onChange={(e) => setLeaderBio(e.target.value)}
                  placeholder="Leadership experience, contributions..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-slate-900 text-xs font-medium resize-none focus:outline-none"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Student Email</label>
                  <input
                    type="email"
                    value={leaderEmail}
                    onChange={(e) => setLeaderEmail(e.target.value)}
                    placeholder="leader@univ-chlef.dz"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-slate-900 text-xs font-medium focus:outline-none"
                  />
                </div>

                <div className="flex items-end pb-2">
                  <label className="inline-flex items-center gap-2 text-xs font-bold text-[#133A66] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={leaderIsFacultyAdvisor}
                      onChange={(e) => setLeaderIsFacultyAdvisor(e.target.checked)}
                      className="w-4 h-4 rounded text-[#FF4A11]"
                    />
                    <span>Faculty Advisor Role</span>
                  </label>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-200 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsLeaderModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-300 bg-white text-slate-800 text-xs font-bold cursor-pointer hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#133A66] text-white text-xs font-bold shadow-md cursor-pointer hover:bg-[#0e2a4a]"
                >
                  {editingLeader ? 'Update Leader' : 'Save Leader'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL FOR ADDING / EDITING NEWS */}
      {isArticleModalOpen && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs">
          <div className="bg-white text-slate-900 rounded-3xl max-w-lg w-full p-6 space-y-4 shadow-2xl relative border border-slate-200 max-h-[90vh] overflow-y-auto">
            <button
              type="button"
              onClick={() => setIsArticleModalOpen(false)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-xl font-extrabold text-[#133A66]">
              {editingArticle ? 'Edit Article' : 'Publish New Announcement'}
            </h3>

            <form onSubmit={handleSaveArticle} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Article Title *</label>
                <input
                  type="text"
                  required
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  placeholder="e.g. Registration Open for Port of Ténès Trip"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-slate-900 text-xs font-medium focus:outline-none"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Category</label>
                  <select
                    value={formCategory}
                    onChange={(e: any) => setFormCategory(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-slate-900 text-xs font-medium"
                  >
                    <option value="Announcement">Announcement</option>
                    <option value="Field Trip">Field Trip</option>
                    <option value="Event">Event</option>
                    <option value="Achievement">Achievement</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Date</label>
                  <input
                    type="text"
                    required
                    value={formDate}
                    onChange={(e) => setFormDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-slate-900 text-xs font-medium focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Cover Image URL</label>
                <input
                  type="url"
                  value={formImageUrl}
                  onChange={(e) => setFormImageUrl(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-slate-900 text-xs font-medium focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Summary Excerpt *</label>
                <textarea
                  rows={2}
                  required
                  value={formSummary}
                  onChange={(e) => setFormSummary(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-slate-900 text-xs font-medium resize-none focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Full Content *</label>
                <textarea
                  rows={4}
                  required
                  value={formContent}
                  onChange={(e) => setFormContent(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-slate-900 text-xs font-medium resize-none focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="pin-article"
                  checked={formIsPinned}
                  onChange={(e) => setFormIsPinned(e.target.checked)}
                  className="w-4 h-4 text-[#FF4A11]"
                />
                <label htmlFor="pin-article" className="text-xs font-bold text-[#133A66] cursor-pointer">
                  Pin to top of news bulletin
                </label>
              </div>

              <div className="pt-3 border-t border-slate-200 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsArticleModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-300 bg-white text-slate-800 text-xs font-bold cursor-pointer hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#133A66] text-white text-xs font-bold shadow-md cursor-pointer hover:bg-[#0e2a4a]"
                >
                  {editingArticle ? 'Save Changes' : 'Publish Article'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
