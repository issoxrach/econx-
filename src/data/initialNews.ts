import { NewsArticle } from '../types';

export const INITIAL_NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'news-1',
    title: 'Registration Now Open for the Port of Ténès Commercial Field Trip',
    category: 'Field Trip',
    date: 'July 28, 2026',
    author: 'Econex Organizing Bureau',
    summary: 'Join Econex Club for an exclusive technical and economic tour of the Port of Ténès. Transportation provided from UHBC Campus.',
    content: `We are excited to announce that registration is officially open for our upcoming pedagogical field trip to the Commercial Port of Ténès!

This field exploration gives students from the Faculty of Economic, Commercial, and Management Sciences a firsthand view of maritime logistics, import/export customs clearance procedures, and port operations in Chlef province.

**Trip Details:**
- **Date:** August 5, 2026
- **Departure:** 08:30 AM from UHBC Central Campus (Hay Es-Salem)
- **Key Focus:** Logistics chain analysis, tariff policies, customs procedures, and regional economic impact.

Seats are limited to 45 students. Priority will be given to registered Econex Club members. Fill out the Join form to confirm your participation!`,
    imageUrl: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=800&q=80',
    isPinned: true,
    createdAt: '2026-07-25T10:00:00.000Z',
  },
  {
    id: 'news-[#2]',
    title: 'Econex Youth Dialogue: "Economic Challenges & Entrepreneurship in Algeria 2026"',
    category: 'Event',
    date: 'July 20, 2026',
    author: 'Scientific Committee',
    summary: 'A successful debate gathering over 120 UHBC students discussing university startups, micro-investments, and youth innovation.',
    content: `Econex Club hosted its 4th Youth Dialogue session at the Main Auditorium of Hassiba Ben Bouali University of Chlef.

The debate focused on university startup incubators, government funding programs for young entrepreneurs, and practical steps for graduating students to build viable business plans in Chlef.

Distinguished guest lecturers praised student engagement and highlighted the importance of student-led economic initiatives.`,
    imageUrl: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=800&q=80',
    isPinned: false,
    createdAt: '2026-07-20T14:30:00.000Z',
  },
  {
    id: 'news-3',
    title: 'Econex Club Wins UHBC University Leadership Excellence Award',
    category: 'Achievement',
    date: 'July 10, 2026',
    author: 'Presidential Office',
    summary: 'Econex Club was awarded 1st Place for Most Active Student Organisation at UHBC for the 2025-2026 academic year.',
    content: `We are immensely proud to announce that Econex Club has been awarded the UHBC University Leadership Excellence Award by the Rectorate of Hassiba Ben Bouali University.

This milestone is a testament to the dedication, creativity, and hard work of all our student members, committee leaders, and university advisors. Thank you to everyone who supported our workshops, field visits, and community debates!`,
    imageUrl: 'https://images.unsplash.com/photo-1531545514256-b1400bc00f31?auto=format&fit=crop&w=800&q=80',
    isPinned: false,
    createdAt: '2026-07-10T09:00:00.000Z',
  }
];
