import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { LeadersSection } from './components/LeadersSection';
import { ActivitiesSection } from './components/ActivitiesSection';
import { NewsSection } from './components/NewsSection';
import { ContactSection } from './components/ContactSection';
import { JoinModal } from './components/JoinModal';
import { AdminLoginModal } from './components/AdminLoginModal';
import { AdminPanel } from './components/AdminPanel';
import { PrintableApplicationModal } from './components/PrintableApplicationModal';
import { Footer } from './components/Footer';
import { NavSection, NewsArticle, JoinFormData, ClubLeader, SiteContent } from './types';
import { Shield } from 'lucide-react';
import { INITIAL_NEWS_ARTICLES } from './data/initialNews';
import { INITIAL_LEADERS } from './components/LeadersSection';

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSection>('home');
  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);
  const [isAdminLoginOpen, setIsAdminLoginOpen] = useState(false);
  const [isAdminPanelOpen, setIsAdminPanelOpen] = useState(false);
  const [selectedAppForPrint, setSelectedAppForPrint] = useState<JoinFormData | null>(null);

  // Admin Auth Token State
  const [adminToken, setAdminToken] = useState<string | null>(() => {
    return localStorage.getItem('econex_admin_token');
  });

  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    return Boolean(localStorage.getItem('econex_admin_token'));
  });

  // Dynamic CMS Site Content State
  const [siteContent, setSiteContent] = useState<SiteContent>({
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
  });

  // Club Leaders State
  const [leaders, setLeaders] = useState<ClubLeader[]>(INITIAL_LEADERS);

  // News Articles State
  const [articles, setArticles] = useState<NewsArticle[]>(INITIAL_NEWS_ARTICLES);

  // Join Submissions State
  const [joinSubmissions, setJoinSubmissions] = useState<JoinFormData[]>([]);

  // Fetch initial data from backend Express REST API on mount
  useEffect(() => {
    // 1. Fetch CMS Site Content
    fetch('/api/site-content')
      .then((res) => res.ok ? res.json() : null)
      .then((data) => {
        if (data && data.heroTitle) setSiteContent(data);
      })
      .catch((err) => console.log('Using default site content:', err));

    // 2. Fetch Leaders
    fetch('/api/leaders')
      .then((res) => res.ok ? res.json() : null)
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) setLeaders(data);
      })
      .catch((err) => console.log('Using default leaders:', err));

    // 3. Fetch News
    fetch('/api/news')
      .then((res) => res.ok ? res.json() : null)
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) setArticles(data);
      })
      .catch((err) => console.log('Using default news:', err));

    // 4. Fetch Join Requests (Requires Admin Auth Token)
    if (adminToken) {
      fetch('/api/join-requests', {
        headers: { 'x-admin-token': adminToken },
      })
        .then((res) => res.ok ? res.json() : null)
        .then((data) => {
          if (Array.isArray(data)) setJoinSubmissions(data);
        })
        .catch((err) => console.log('Could not fetch join requests:', err));
    }
  }, [adminToken]);

  // Sync admin state with localStorage
  useEffect(() => {
    if (adminToken) {
      localStorage.setItem('econex_admin_token', adminToken);
      setIsAdmin(true);
    } else {
      localStorage.removeItem('econex_admin_token');
      setIsAdmin(false);
    }
  }, [adminToken]);

  // Scroll Sync
  useEffect(() => {
    const handleScroll = () => {
      const sections: NavSection[] = ['home', 'about', 'leaders', 'activities', 'news', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Helper for authenticated fetch headers
  const getAuthHeaders = () => ({
    'Content-Type': 'application/json',
    ...(adminToken ? { 'x-admin-token': adminToken } : {}),
  });

  // ==========================================
  // BACKEND API INTEGRATION HANDLERS
  // ==========================================

  // CMS Handler
  const handleSaveSiteContent = async (updated: SiteContent) => {
    try {
      const res = await fetch('/api/site-content', {
        method: 'PUT',
        headers: getAuthHeaders(),
        body: JSON.stringify(updated),
      });
      if (res.ok) {
        setSiteContent(updated);
      }
    } catch (e) {
      console.error('Failed to save site content to server', e);
      setSiteContent(updated);
    }
  };

  // Leaders Handlers
  const handleAddLeader = async (leader: Omit<ClubLeader, 'id'>) => {
    try {
      const res = await fetch('/api/leaders', {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(leader),
      });
      if (res.ok) {
        const created = await res.json();
        setLeaders((prev) => [created, ...prev]);
      }
    } catch (e) {
      console.error('Failed to add leader', e);
      const fallback: ClubLeader = { ...leader, id: 'leader-' + Date.now() };
      setLeaders((prev) => [fallback, ...prev]);
    }
  };

  const handleUpdateLeader = async (updated: ClubLeader) => {
    try {
      const res = await fetch(`/api/leaders/${updated.id}`, {
        method: 'PUT',
        headers: getAuthHeaders(),
        body: JSON.stringify(updated),
      });
      if (res.ok) {
        setLeaders((prev) => prev.map((l) => (l.id === updated.id ? updated : l)));
      }
    } catch (e) {
      console.error('Failed to update leader', e);
      setLeaders((prev) => prev.map((l) => (l.id === updated.id ? updated : l)));
    }
  };

  const handleDeleteLeader = async (id: string) => {
    try {
      await fetch(`/api/leaders/${id}`, {
        method: 'DELETE',
        headers: getAuthHeaders(),
      });
      setLeaders((prev) => prev.filter((l) => l.id !== id));
    } catch (e) {
      console.error('Failed to delete leader', e);
      setLeaders((prev) => prev.filter((l) => l.id !== id));
    }
  };

  // News Handlers
  const handleAddArticle = async (newArticle: Omit<NewsArticle, 'id' | 'createdAt'>) => {
    try {
      const res = await fetch('/api/news', {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(newArticle),
      });
      if (res.ok) {
        const created = await res.json();
        setArticles((prev) => [created, ...prev]);
      }
    } catch (e) {
      console.error('Failed to publish news', e);
      const fallback: NewsArticle = { ...newArticle, id: 'news-' + Date.now(), createdAt: new Date().toISOString() };
      setArticles((prev) => [fallback, ...prev]);
    }
  };

  const handleUpdateArticle = async (updatedArticle: NewsArticle) => {
    try {
      const res = await fetch(`/api/news/${updatedArticle.id}`, {
        method: 'PUT',
        headers: getAuthHeaders(),
        body: JSON.stringify(updatedArticle),
      });
      if (res.ok) {
        setArticles((prev) => prev.map((a) => (a.id === updatedArticle.id ? updatedArticle : a)));
      }
    } catch (e) {
      setArticles((prev) => prev.map((a) => (a.id === updatedArticle.id ? updatedArticle : a)));
    }
  };

  const handleDeleteArticle = async (id: string) => {
    try {
      await fetch(`/api/news/${id}`, {
        method: 'DELETE',
        headers: getAuthHeaders(),
      });
      setArticles((prev) => prev.filter((a) => a.id !== id));
    } catch (e) {
      setArticles((prev) => prev.filter((a) => a.id !== id));
    }
  };

  const handleTogglePin = async (id: string) => {
    const target = articles.find((a) => a.id === id);
    if (!target) return;
    const updated = { ...target, isPinned: !target.isPinned };
    await handleUpdateArticle(updated);
  };

  // Join Requests Handlers
  const handleAddSubmission = async (submission: JoinFormData) => {
    try {
      const res = await fetch('/api/join-requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(submission),
      });
      if (res.ok) {
        const created = await res.json();
        setJoinSubmissions((prev) => [created, ...prev]);
      }
    } catch (e) {
      console.error('Failed to submit join request', e);
      setJoinSubmissions((prev) => [submission, ...prev]);
    }
  };

  const handleUpdateSubmissionStatus = async (id: string, status: 'Pending' | 'Approved' | 'Rejected') => {
    try {
      const res = await fetch(`/api/join-requests/${id}/status`, {
        method: 'PUT',
        headers: getAuthHeaders(),
        body: JSON.stringify({ status }),
      });
      if (res.ok) {
        setJoinSubmissions((prev) => prev.map((s) => (s.id === id ? { ...s, status } : s)));
      }
    } catch (e) {
      setJoinSubmissions((prev) => prev.map((s) => (s.id === id ? { ...s, status } : s)));
    }
  };

  const handleDeleteSubmission = async (id: string) => {
    try {
      await fetch(`/api/join-requests/${id}`, {
        method: 'DELETE',
        headers: getAuthHeaders(),
      });
      setJoinSubmissions((prev) => prev.filter((s) => s.id !== id));
    } catch (e) {
      setJoinSubmissions((prev) => prev.filter((s) => s.id !== id));
    }
  };

  // Admin Auth Handlers
  const handleAdminLoginSuccess = (token: string) => {
    setAdminToken(token);
    setIsAdmin(true);
    setIsAdminPanelOpen(true);
  };

  const handleAdminLogout = () => {
    if (adminToken) {
      fetch('/api/admin/logout', {
        method: 'POST',
        headers: { 'x-admin-token': adminToken },
      }).catch(() => {});
    }
    setAdminToken(null);
    setIsAdmin(false);
    setIsAdminPanelOpen(false);
    setIsAdminLoginOpen(false);
  };

  return (
    <div className="min-h-screen bg-white text-[#333333] flex flex-col font-sans selection:bg-[#FF4A11] selection:text-white">
      {/* Navbar fixed at top */}
      <Navbar
        activeSection={activeSection}
        onNavigate={(section) => setActiveSection(section)}
        onOpenJoinModal={() => setIsJoinModalOpen(true)}
        isAdmin={isAdmin}
        onOpenAdminLogin={() => setIsAdminLoginOpen(true)}
        onOpenAdminPanel={() => setIsAdminPanelOpen(true)}
      />

      {/* Main Page Content */}
      <main className="flex-1">
        <Hero
          onNavigate={(section) => setActiveSection(section)}
          onOpenJoinModal={() => setIsJoinModalOpen(true)}
          siteContent={siteContent}
        />
        <AboutSection siteContent={siteContent} />
        <LeadersSection leaders={leaders} />
        <ActivitiesSection onOpenJoinModal={() => setIsJoinModalOpen(true)} />
        <NewsSection
          articles={articles}
          isAdmin={isAdmin}
          onOpenAdminPanel={() => setIsAdminPanelOpen(true)}
          onOpenAdminLogin={() => setIsAdminLoginOpen(true)}
        />
        <ContactSection siteContent={siteContent} />
      </main>

      {/* Footer */}
      <Footer
        onNavigate={(section) => setActiveSection(section)}
        onOpenJoinModal={() => setIsJoinModalOpen(true)}
        onOpenAdminLogin={() => {
          if (isAdmin) {
            setIsAdminPanelOpen(true);
          } else {
            setIsAdminLoginOpen(true);
          }
        }}
      />

      {/* Persistent Floating Admin Control Panel Button */}
      {isAdmin && (
        <div className="fixed bottom-6 right-6 z-40">
          <button
            onClick={() => setIsAdminPanelOpen(true)}
            className="bg-[#133A66] hover:bg-[#0e2a4a] text-white px-4 py-3 rounded-2xl font-bold text-xs shadow-2xl border-2 border-[#FF4A11] flex items-center gap-2.5 transition-all transform hover:scale-105 active:scale-95 cursor-pointer"
          >
            <Shield className="w-5 h-5 text-[#FF4A11]" />
            <span className="hidden sm:inline">Admin Control Panel</span>
            <span className="sm:hidden">Admin</span>
            <span className="px-1.5 py-0.5 rounded bg-[#FF4A11] text-white text-[10px] font-mono font-extrabold">
              ACTIVE
            </span>
          </button>
        </div>
      )}

      {/* Join Registration Modal */}
      <JoinModal
        isOpen={isJoinModalOpen}
        onClose={() => setIsJoinModalOpen(false)}
        onAddSubmission={handleAddSubmission}
      />

      {/* Admin Login Modal */}
      <AdminLoginModal
        isOpen={isAdminLoginOpen}
        onClose={() => setIsAdminLoginOpen(false)}
        isAdmin={isAdmin}
        onLoginSuccess={handleAdminLoginSuccess}
        onLogout={handleAdminLogout}
        onOpenAdminPanel={() => setIsAdminPanelOpen(true)}
      />

      {/* Admin Control Panel Modal */}
      <AdminPanel
        isOpen={isAdminPanelOpen}
        onClose={() => setIsAdminPanelOpen(false)}
        siteContent={siteContent}
        onSaveSiteContent={handleSaveSiteContent}
        leaders={leaders}
        onAddLeader={handleAddLeader}
        onUpdateLeader={handleUpdateLeader}
        onDeleteLeader={handleDeleteLeader}
        articles={articles}
        onAddArticle={handleAddArticle}
        onUpdateArticle={handleUpdateArticle}
        onDeleteArticle={handleDeleteArticle}
        onTogglePin={handleTogglePin}
        joinSubmissions={joinSubmissions}
        onUpdateSubmissionStatus={handleUpdateSubmissionStatus}
        onDeleteSubmission={handleDeleteSubmission}
        onSelectApplicationForPrint={(app) => setSelectedAppForPrint(app)}
        onLogout={handleAdminLogout}
      />

      {/* Printable Application Modal */}
      <PrintableApplicationModal
        application={selectedAppForPrint}
        onClose={() => setSelectedAppForPrint(null)}
      />
    </div>
  );
}
