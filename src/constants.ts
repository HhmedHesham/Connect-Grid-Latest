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
    title: "E-commerce SEO Overhaul",
    category: "SEO & Content Marketing",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop",
    link: "/case-studies/ecommerce-seo-overhaul",
  },
  {
    title: "B2B Social Media Campaign",
    category: "Social Media Management",
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=1974&auto=format&fit=crop",
    link: "/case-studies/b2b-social-media-campaign",
  },
  {
    title: "Brand Identity for a Startup",
    category: "Branding & Web Design",
    image: "https://images.unsplash.com/photo-1559028006-44a3a5f031d8?q=80&w=1935&auto=format&fit=crop",
    link: "/case-studies/brand-identity-for-startup",
  },
];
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
export const CASE_STUDIES_DETAILS = {
  'ecommerce-seo-overhaul': {
    title: "E-commerce SEO Overhaul for InnovateTech",
    category: "SEO & Content Marketing",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop",
    challenge: "InnovateTech, a growing e-commerce store for consumer electronics, was struggling with low organic visibility. Despite having great products, they were outranked by larger competitors for crucial keywords, leading to stagnant organic traffic and sales.",
    solution: "Connect Grid conducted a comprehensive SEO audit, identifying technical issues, content gaps, and backlink opportunities. We implemented a multi-faceted strategy that included: a complete technical SEO fix, a keyword-driven content plan for the blog and product categories, and a targeted link-building campaign to build domain authority.",
    results: {
      summary: "The campaign dramatically improved InnovateTech's search engine rankings, leading to a significant and sustainable increase in organic traffic and revenue.",
      stats: [
        { value: "120%", label: "Increase in Organic Traffic" },
        { value: "75%", label: "Increase in Organic Revenue" },
        { value: "Top 3", label: "Ranking for 50+ Keywords" },
      ],
    },
    services: ['Search Engine Optimization (SEO)', 'Content Marketing', 'Digital Marketing Strategy'],
  },
  'b2b-social-media-campaign': {
    title: "B2B Social Media Campaign for TechSolutions",
    category: "Social Media Management",
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=1974&auto=format&fit=crop",
    challenge: "TechSolutions, a B2B software provider, wanted to leverage LinkedIn to generate high-quality leads. Their existing social media presence was inconsistent and failed to engage their target audience of C-level executives and IT managers.",
    solution: "We developed a sophisticated LinkedIn strategy focused on thought leadership. This involved creating and sharing in-depth articles, case studies, and video content. We also launched a targeted LinkedIn Ads campaign aimed at key decision-makers, using precise audience segmentation and compelling ad copy.",
    results: {
      summary: "The campaign successfully positioned TechSolutions as an industry leader on LinkedIn, resulting in a substantial increase in qualified leads and a lower cost-per-acquisition.",
      stats: [
        { value: "300%", label: "Increase in LinkedIn Engagement" },
        { value: "4x", label: "More Marketing Qualified Leads" },
        { value: "40%", label: "Decrease in Cost-Per-Lead" },
      ],
    },
    services: ['Social Media Management', 'Pay-Per-Click Advertising (PPC)', 'Content Marketing'],
  },
  'brand-identity-for-startup': {
    title: "Brand Identity for EcoGoods Startup",
    category: "Branding & Web Design",
    image: "https://images.unsplash.com/photo-1559028006-44a3a5f031d8?q=80&w=1935&auto=format&fit=crop",
    challenge: "EcoGoods, a new startup offering sustainable home products, needed a brand identity and e-commerce website that would communicate their eco-friendly values and appeal to a conscious consumer base in a crowded market.",
    solution: "Connect Grid created a complete brand identity, including a logo, color palette, and typography that reflected nature and sustainability. We then designed and developed a user-friendly Shopify website with a clean, minimalist aesthetic, focusing on storytelling and product transparency to build trust with customers.",
    results: {
      summary: "The new brand identity and website gave EcoGoods a professional and compelling market presence, contributing to a highly successful launch and strong initial sales.",
      stats: [
        { value: "500+", label: "Pre-launch Signups" },
        { value: "3.5%", label: "E-commerce Conversion Rate" },
        { value: "25%", label: "Higher Average Order Value" },
      ],
    },
    services: ['Brand Identity & Design', 'Web Design & Development', 'Digital Marketing Strategy'],
  },
};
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