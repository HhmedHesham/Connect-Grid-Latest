import {
  Search,
  Users,
  Briefcase,
  Mail,
  PenTool,
  LayoutGrid,
  Palette,
  LineChart,
  Target,
  Megaphone,
  Settings,
  BarChart,
  Paintbrush,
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
    image: "https://i.ibb.co/4g9whMzF/Elaf-Dental-Aesthetic-Center.webp",
    link: "/case-studies/elaf-dental-center",
  },
  {
    slug: "accurate-system",
    title: "Accurate System Tech",
    category: "Website",
    image: "https://i.ibb.co/bRB9Cd71/Accurate-Systems.webp",
    link: "/case-studies/accurate-system",
  },
  {
    slug: "dr-ihab-elsharkawy",
    title: "Dr. Ihab Elsharkawy Clinic",
    category: "Branding",
    image: "https://i.ibb.co/BVb3KMcY/Dr-Ihab-Elsharkawy.webp",
    link: "/case-studies/dr-ihab-elsharkawy",
  },
  {
    slug: "shifaa-medical-center",
    title: "Shifaa Medical Center",
    category: "Branding",
    image: "https://i.ibb.co/svjkDR4V/Shifaa-Medical-Center.webp",
    link: "/case-studies/shifaa-medical-center",
  },
  {
    slug: "crepe-juice-branding",
    title: "Crepe & Juice",
    category: "Branding",
    image: "https://i.ibb.co/HpD08y5M/Crepe-Juice.webp",
    link: "/case-studies/crepe-juice-branding",
  },
  {
    slug: "flexi-car-rental",
    title: "Flexi Car Rental",
    category: "Website",
    image: "https://i.ibb.co/RpGk4qwg/Flexi-Car.webp",
    link: "/case-studies/flexi-car-rental",
  },
];
export const CASE_STUDIES_DETAILS: Record<string, { image: string }> = {
  'elaf-dental-center': { image: "https://i.ibb.co/4g9whMzF/Elaf-Dental-Aesthetic-Center.webp" },
  'caber-design': { image: "https://i.ibb.co/h190Z86b/Caber.webp" },
  'arwad-branding': { image: "https://i.ibb.co/5XrwjT5F/Arwad.webp" },
  'accurate-system': { image: "https://i.ibb.co/bRB9Cd71/Accurate-Systems.webp" },
  'abu-al-ward-phone': { image: "https://i.ibb.co/XwkHNNK/Abu-elward-Phone.webp" },
  'dr-ihab-elsharkawy': { image: "https://i.ibb.co/BVb3KMcY/Dr-Ihab-Elsharkawy.webp" },
  'devok-branding': { image: "https://i.ibb.co/hJ3jYSM1/Devok.webp" },
  'abo-ali-group': { image: "https://i.ibb.co/NgqNZ6k2/Abo-Ali-Group.webp" },
  'damcon-identity': { image: "https://i.ibb.co/VcDNV4KQ/Damcon.webp" },
  'astiri-luxury': { image: "https://i.ibb.co/XkX61btT/Astiri.webp" },
  'bareq-pixel': { image: "https://i.ibb.co/7tKNSWbs/Bareq-Pixel.webp" },
  'al-sebha-stones': { image: "https://i.ibb.co/0pWSjBpM/Al-Sebha-Stones.webp" },
  'wahj-al-shamal': { image: "https://i.ibb.co/bR130G8J/Wahj-Al-Shamal.webp" },
  'al-tarek-industries': { image: "https://i.ibb.co/gb6Qgg0r/Al-Tarek-Food-Industries.webp" },
  'flexi-car-rental': { image: "https://i.ibb.co/RpGk4qwg/Flexi-Car.webp" },
  'reem-al-sidra': { image: "https://i.ibb.co/xS061Kd8/Reem-Al-Sidra.webp" },
  'shifaa-medical-center': { image: "https://i.ibb.co/svjkDR4V/Shifaa-Medical-Center.webp" },
  'crepe-juice-branding': { image: "https://i.ibb.co/HpD08y5M/Crepe-Juice.webp" }
};
export const SOCIAL_LINKS = {
  linkedin: "https://www.linkedin.com/company/connect-grid/",
  facebook: "#",
  instagram: "#",
  x: "#",
};
export const BLOG_POSTS: Record<string, any> = {
  'the-ultimate-guide-to-seo-in-2024': {
    title: 'The Ultimate Guide to SEO in 2024',
    author: 'Hassan ElSayed',
    date: '2024-05-15',
    readTime: '8 min',
    image: 'https://images.unsplash.com/photo-1554415707-6e8cfc93fe23?q=80&w=2070&auto=format&fit=crop',
  },
  '5-social-media-trends-to-watch': {
    title: '5 Social Media Trends Your Business Can\'t Ignore',
    author: 'Omar AlKhateb',
    date: '2024-05-10',
    readTime: '6 min',
    image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=1974&auto=format&fit=crop',
  },
  'ppc-vs-seo-which-is-right-for-you': {
    title: 'PPC vs. SEO: Which Is Right for Your Business?',
    author: 'Ahmed Hesham',
    date: '2024-05-01',
    readTime: '7 min',
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2070&auto=format&fit=crop',
  },
};
export const CLIENT_LOGOS = [
  { name: "InnovateTech", logo: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?q=80&w=2073&auto=format&fit=crop&bg=white" },
  { name: "TechSolutions", logo: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2070&auto=format&fit=crop&bg=white" },
  { name: "EcoGoods", logo: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070&auto=format&fit=crop&bg=white" },
  { name: "FashionForward", logo: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1999&auto=format&fit=crop&bg=white" },
  { name: "BuildRight", logo: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop&bg=white" },
  { name: "GourmetKitchen", logo: "https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80&w=2074&auto=format&fit=crop&bg=white" },
];
export const TEAM_MEMBERS = [
  { name: "Hisham Ar-Rassy", avatar: "https://i.pravatar.cc/150?img=11" },
  { name: "Ahmed Hesham", avatar: "https://i.pravatar.cc/150?img=12" },
  { name: "Hassan ElSayed", avatar: "https://i.pravatar.cc/150?img=13" },
  { name: "Omar AlKhateb", avatar: "https://i.pravatar.cc/150?img=14" },
];