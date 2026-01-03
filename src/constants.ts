import {
  BarChart,
  Megaphone,
  Paintbrush,
  Search,
  Settings,
  Users,
  Briefcase,
  Mail,
  PenTool,
  TrendingUp,
  LayoutGrid,
  Palette,
  LineChart,
  Target,
} from 'lucide-react';
export const CONTACT_DETAILS = {
  email: "info@connect-grid.com",
  phone: "+966504913826",
  phoneFormatted: "+966 50 491 3826",
  whatsapp: "https://wa.me/966504913826",
  calendly: "https://calendly.com/heshama7793/30min",
  address: "Saudi Arabia, Riyadh, Olaya",
};
export const NAV_LINKS = [
  { href: '/#our-work', key: 'ourWork' },
  { href: '/case-studies', key: 'caseStudies' },
  { href: '/packages', key: 'packages' },
  { href: '/about', key: 'about' },
  { href: '/blog', key: 'blog' },
  { href: '/careers', key: 'careers' },
  { href: '/contact', key: 'contact' },
];
export const SERVICES = [
    { name: 'Digital Marketing Strategy', slug: 'digital-marketing-strategy', icon: Briefcase },
    { name: 'Social Media Management', slug: 'social-media-management', icon: Users },
    { name: 'Search Engine Optimization (SEO)', slug: 'search-engine-optimization', icon: Search },
    { name: 'Pay-Per-Click Advertising (PPC)', slug: 'pay-per-click-advertising', icon: Megaphone },
    { name: 'Content Marketing', slug: 'content-marketing', icon: PenTool },
    { name: 'Email Marketing', slug: 'email-marketing', icon: Mail },
    { name: 'Web Design & Development', slug: 'web-design-development', icon: LayoutGrid },
    { name: 'Brand Identity & Design', slug: 'brand-identity-design', icon: Palette },
    { name: 'Analytics & Reporting', slug: 'analytics-reporting', icon: LineChart },
    { name: 'Conversion Rate Optimization', slug: 'conversion-rate-optimization', icon: Target },
];
export const HOMEPAGE_SERVICES = [
  { slug: 'digital-marketing-strategy', icon: Settings },
  { slug: 'social-media-management', icon: Users },
  { slug: 'search-engine-optimization', icon: Search },
  { slug: 'pay-per-click-advertising', icon: Megaphone },
  { slug: 'content-marketing', icon: Paintbrush },
  { slug: 'web-design-development', icon: BarChart },
];
export const TESTIMONIAL_AVATARS = [
  { avatar: "https://i.pravatar.cc/150?img=1" },
  { avatar: "https://i.pravatar.cc/150?img=2" },
  { avatar: "https://i.pravatar.cc/150?img=3" },
  { avatar: "https://i.pravatar.cc/150?img=4" },
  { avatar: "https://i.pravatar.cc/150?img=5" },
];
export const PORTFOLIO_ITEMS = [
  {
    slug: "elaf-dental-center",
    title: "Elaf Dental & Aesthetic Center",
    category: "Digital Marketing",
    image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=2070&auto=format&fit=crop",
    link: "/case-studies/elaf-dental-center",
  },
  {
    slug: "accurate-system",
    title: "Accurate System Tech",
    category: "Website",
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=2070&auto=format&fit=crop",
    link: "/case-studies/accurate-system",
  },
  {
    slug: "dr-ihab-elsharkawy",
    title: "Dr. Ihab Elsharkawy Clinic",
    category: "Branding",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2070&auto=format&fit=crop",
    link: "/case-studies/dr-ihab-elsharkawy",
  },
  {
    slug: "shifaa-medical-center",
    title: "Shifaa Medical Center",
    category: "Branding",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2053&auto=format&fit=crop",
    link: "/case-studies/shifaa-medical-center",
  },
  {
    slug: "crepe-juice-branding",
    title: "Crepe & Juice",
    category: "Branding",
    image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=2070&auto=format&fit=crop",
    link: "/case-studies/crepe-juice-branding",
  },
  {
    slug: "flexi-car-rental",
    title: "Flexi Car Rental",
    category: "Website",
    image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=2070&auto=format&fit=crop",
    link: "/case-studies/flexi-car-rental",
  },
];
export const CASE_STUDIES_DETAILS = {
  'elaf-dental-center': {
    image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=2070&auto=format&fit=crop",
    staticStats: [
      { value: "45%", label: "Patient Growth" },
      { value: "2M+", label: "Social Reach" },
      { value: "15%", label: "Conv. Rate" }
    ]
  },
  'caber-design': {
    image: "https://images.unsplash.com/photo-1572044162444-ad60f128bde2?q=80&w=2070&auto=format&fit=crop",
    staticStats: [
      { value: "100%", label: "Satisfaction" },
      { value: "30+", label: "Assets" },
      { value: "2x", label: "Speed" }
    ]
  },
  'arwad-branding': {
    image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=2071&auto=format&fit=crop",
    staticStats: [
      { value: "New", label: "Identity" },
      { value: "85%", label: "Recall" },
      { value: "Pro", label: "Finish" }
    ]
  },
  'accurate-system': {
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=2070&auto=format&fit=crop",
    staticStats: [
      { value: "80%", label: "Lead Gen" },
      { value: "99.9%", label: "Uptime" },
      { value: "Fast", label: "Load" }
    ]
  },
  'abu-al-ward-phone': {
    image: "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?q=80&w=2070&auto=format&fit=crop",
    staticStats: [
      { value: "300%", label: "Inquiries" },
      { value: "50k", label: "Followers" },
      { value: "Top", label: "Share" }
    ]
  },
  'dr-ihab-elsharkawy': {
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2070&auto=format&fit=crop",
    staticStats: [
      { value: "Omni", label: "Presence" },
      { value: "10k+", label: "Leads" },
      { value: "Modern", label: "Brand" }
    ]
  },
  'devok-branding': {
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?q=80&w=2068&auto=format&fit=crop",
    staticStats: [
      { value: "Iconic", label: "Design" },
      { value: "Solid", label: "Foundation" },
      { value: "Elite", label: "Feel" }
    ]
  },
  'abo-ali-group': {
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop",
    staticStats: [
      { value: "Unified", label: "Identity" },
      { value: "Legacy", label: "Build" },
      { value: "Trust", label: "Up" }
    ]
  },
  'damcon-identity': {
    image: "https://images.unsplash.com/photo-1503387762-592dea58ef21?q=80&w=2031&auto=format&fit=crop",
    staticStats: [
      { value: "Bold", label: "Presence" },
      { value: "Strong", label: "Vibe" },
      { value: "Urban", label: "Edge" }
    ]
  },
  'astiri-luxury': {
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop",
    staticStats: [
      { value: "Premium", label: "Appeal" },
      { value: "Vogue", label: "Style" },
      { value: "Rare", label: "Design" }
    ]
  },
  'bareq-pixel': {
    image: "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=2070&auto=format&fit=crop",
    staticStats: [
      { value: "Digital", label: "First" },
      { value: "Vivid", label: "Colors" },
      { value: "Sharp", label: "Look" }
    ]
  },
  'al-sebha-stones': {
    image: "https://images.unsplash.com/photo-1544411047-c491e34a2450?q=80&w=2070&auto=format&fit=crop",
    staticStats: [
      { value: "Classic", label: "Web" },
      { value: "Direct", label: "Sales" },
      { value: "Legacy", label: "Site" }
    ]
  },
  'wahj-al-shamal': {
    image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=2083&auto=format&fit=crop",
    staticStats: [
      { value: "Luxe", label: "Web" },
      { value: "High", label: "Class" },
      { value: "Clean", label: "UI" }
    ]
  },
  'al-tarek-industries': {
    image: "https://images.unsplash.com/photo-1518063319789-7217e6706b04?q=80&w=2070&auto=format&fit=crop",
    staticStats: [
      { value: "B2B", label: "Reach" },
      { value: "Steady", label: "Growth" },
      { value: "Market", label: "Lead" }
    ]
  },
  'flexi-car-rental': {
    image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=2070&auto=format&fit=crop",
    staticStats: [
      { value: "Booking+", label: "200%" },
      { value: "Mobile", label: "First" },
      { value: "Easy", label: "UX" }
    ]
  },
  'reem-al-sidra': {
    image: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=2070&auto=format&fit=crop",
    staticStats: [
      { value: "Floral", label: "Theme" },
      { value: "Grace", label: "Style" },
      { value: "Fresh", label: "Identity" }
    ]
  },
  'shifaa-medical-center': {
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2053&auto=format&fit=crop",
    staticStats: [
      { value: "Vital", label: "Trust" },
      { value: "Safe", label: "Feel" },
      { value: "Clear", label: "Comm" }
    ]
  },
  'crepe-juice-branding': {
    image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=2070&auto=format&fit=crop",
    staticStats: [
      { value: "Tasty", label: "Design" },
      { value: "Vibrant", label: "Colors" },
      { value: "Fast", label: "Recall" }
    ]
  }
};
export const SOCIAL_LINKS = {
  linkedin: "https://www.linkedin.com/company/connect-grid/",
  facebook: "#",
  instagram: "#",
  x: "#",
};
export const TEAM_MEMBERS = [
  {
    name: "Mohammed Abu Khamseen",
    title: "CEO & Founder",
    avatar: "https://i.pravatar.cc/150?img=11",
    bio: "Visionary leader with a passion for digital innovation and strategic growth.",
  },
  {
    name: "Ahmed Hesham",
    title: "Chief Operations Officer",
    avatar: "https://i.pravatar.cc/150?img=12",
    bio: "Expert in optimizing processes and ensuring operational excellence across all projects.",
  },
  {
    name: "Hassan ElSayed",
    title: "Marketing Director",
    avatar: "https://i.pravatar.cc/150?img=13",
    bio: "Creative strategist who crafts compelling campaigns that captivate audiences.",
  },
  {
    name: "Omar AlKhateb",
    title: "Creative Director",
    avatar: "https://i.pravatar.cc/150?img=14",
    bio: "The artistic force behind our stunning designs and impactful brand identities.",
  },
];
export const CLIENT_LOGOS = [
  { name: "InnovateTech", logo: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?q=80&w=2073&auto=format&fit=crop&bg=white" },
  { name: "TechSolutions", logo: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2070&auto=format&fit=crop&bg=white" },
  { name: "EcoGoods", logo: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070&auto=format&fit=crop&bg=white" },
  { name: "FashionForward", logo: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1999&auto=format&fit=crop&bg=white" },
  { name: "BuildRight", logo: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop&bg=white" },
  { name: "GourmetKitchen", logo: "https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80&w=2074&auto=format&fit=crop&bg=white" },
];
export const BLOG_POSTS = {
  'the-ultimate-guide-to-seo-in-2024': {
    title: 'The Ultimate Guide to SEO in 2024',
    author: 'Hassan ElSayed',
    date: '2024-05-15',
    readTime: '8 min',
    image: 'https://images.unsplash.com/photo-1554415707-6e8cfc93fe23?q=80&w=2070&auto=format&fit=crop',
    excerpt: 'Search Engine Optimization is constantly evolving. In this guide, we break down the most critical ranking factors and strategies you need to know to dominate the SERPs in 2024.',
    content: [
      'The digital landscape is in a perpetual state of flux, and SEO is no exception. What worked last year might not be as effective today. As we navigate 2024, understanding the core pillars of modern SEO is crucial for any business looking to increase its online visibility. This guide will walk you through the essential components of a successful SEO strategy.',
      'First and foremost, user experience (UX) has become a cornerstone of SEO. Google\'s algorithm increasingly favors websites that provide a seamless, intuitive, and engaging experience for visitors. This includes fast loading times (Core Web Vitals), mobile-friendliness, and easy navigation. A user who enjoys their time on your site is more likely to stay longer, reducing bounce rates and signaling to search engines that your content is valuable.',
      'Content remains king, but the kingdom has new rules. High-quality, in-depth, and authoritative content is non-negotiable. E-E-A-T (Experience, Expertise, Authoritativeness, and Trustworthiness) is a critical concept, especially for "Your Money or Your Life" (YMYL) topics. Your content must not only be well-written and relevant but also demonstrate a deep understanding of the subject matter, backed by credible sources and author credentials.',
      'Finally, technical SEO forms the foundation upon which great content and UX can shine. This includes a logical site structure, clean URLs, proper use of header tags, schema markup for rich snippets, and an optimized robots.txt file. Without a solid technical foundation, even the best content may struggle to rank. By focusing on these three pillars—User Experience, High-Quality Content, and Technical SEO—you can build a robust strategy that stands the test of time and algorithm updates.'
    ],
  },
  '5-social-media-trends-to-watch': {
    title: '5 Social Media Trends Your Business Can\'t Ignore',
    author: 'Omar AlKhateb',
    date: '2024-05-10',
    readTime: '6 min',
    image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=1974&auto=format&fit=crop',
    excerpt: 'From the rise of AI-driven content to the dominance of short-form video, we explore the top 5 social media trends that will shape marketing strategies this year.',
    content: [
      'Social media is a fast-paced world where trends can emerge and fade in the blink of an eye. For businesses, staying ahead of the curve is essential to maintaining relevance and effectively engaging with their audience. Here are five key trends that are defining the social media landscape this year.',
      '1. The Dominance of Short-Form Video: Platforms like TikTok, Instagram Reels, and YouTube Shorts continue to capture user attention. These bite-sized videos are perfect for storytelling, tutorials, and behind-the-scenes content. Businesses that can create authentic and entertaining short-form video will have a significant advantage.',
      '2. AI in Content Creation: Artificial intelligence is no longer a futuristic concept; it\'s a practical tool for social media managers. AI can help with generating content ideas, writing copy, creating images, and even analyzing performance data to suggest optimizations. Leveraging AI can save time and enhance creativity.',
      '3. The Shift to Niche Communities: Users are increasingly seeking more meaningful connections in smaller, private communities (e.g., Discord servers, Facebook Groups). Brands that can foster or participate in these niche communities can build deeper relationships and brand loyalty.',
      '4. Social Commerce is Maturing: The line between social media and e-commerce is blurring. In-app shopping features are becoming more sophisticated, allowing users to discover and purchase products without ever leaving the platform. A seamless social shopping experience is becoming a must-have.',
      '5. Authenticity Over Everything: Polished, overly-produced content is losing its appeal. Today\'s consumers crave authenticity and transparency. Brands that showcase their human side, embrace user-generated content (UGC), and are not afraid to be real will resonate most with their audience.'
    ],
  },
  'ppc-vs-seo-which-is-right-for-you': {
    title: 'PPC vs. SEO: Which Is Right for Your Business?',
    author: 'Ahmed Hesham',
    date: '2024-05-01',
    readTime: '7 min',
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2070&auto=format&fit=crop',
    excerpt: 'A common dilemma for marketers is choosing between PPC and SEO. Both are powerful, but they serve different purposes. We break down the pros and cons to help you decide.',
    content: [
      'When it comes to driving traffic from search engines, two primary strategies stand out: Pay-Per-Click (PPC) advertising and Search Engine Optimization (SEO). While both aim to increase your visibility on search engine results pages (SERPs), they operate very differently. Understanding their strengths and weaknesses is key to allocating your marketing budget effectively.',
      'SEO is the practice of optimizing your website to rank higher in the organic (non-paid) search results. Its biggest advantage is its potential for long-term, sustainable traffic. Once you achieve high rankings for your target keywords, you can receive a steady stream of "free" traffic. SEO builds brand credibility and authority over time. However, it\'s a long game; it can take months, or even years, to see significant results, and it requires continuous effort to maintain rankings.',
      'PPC, on the other hand, involves paying for ads to appear at the top of the search results. The most significant benefit of PPC is its speed. You can start driving targeted traffic to your website almost instantly. It offers a high degree of control and measurability; you can target specific demographics, track your return on investment (ROI) precisely, and A/B test ad copy and landing pages. The main drawback is the cost. The traffic stops as soon as you stop paying, and it can become expensive in competitive industries.',
      'So, which is right for you? The answer is often "both." A balanced digital marketing strategy frequently involves using PPC for immediate results and lead generation while simultaneously investing in a long-term SEO strategy to build organic authority and reduce reliance on paid ads over time. For a new business, PPC can provide the initial traction needed to get off the ground. For an established business, SEO might be the primary focus, with PPC used for specific campaigns or to target highly competitive keywords. Ultimately, the best approach depends on your budget, timeline, and business goals.'
    ],
  },
};
export const CAREER_OPENINGS = [
  {
    title: "Digital Marketing Specialist",
    location: "Riyadh, Saudi Arabia",
    type: "Full-time",
    description: "We are looking for a data-driven Digital Marketing Specialist to develop, implement, track, and optimize our digital marketing campaigns across all digital channels.",
  },
  {
    title: "SEO Analyst",
    location: "Remote",
    type: "Full-time",
    description: "Join our team as an SEO Analyst to manage all search engine optimization activities, including content strategy, link building, and keyword strategy to increase rankings.",
  },
  {
    title: "Social Media Manager",
    location: "Riyadh, Saudi Arabia",
    type: "Full-time",
    description: "We're hiring a creative Social Media Manager to manage our clients' social media presence, create engaging content, and grow their online communities.",
  },
  {
    title: "Frontend Developer (React)",
    location: "Remote",
    type: "Contract",
    description: "Seeking a skilled React developer to help us build and maintain stunning, high-performance web applications for our clients. Strong experience with Tailwind CSS is a must.",
  },
];