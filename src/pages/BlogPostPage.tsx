import { useParams, Navigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Calendar, Clock, User, Linkedin, Twitter, Facebook } from 'lucide-react';
import { Breadcrumbs } from '@/components/shared/Breadcrumbs';
import { BLOG_POSTS } from '@/constants';
import { Seo } from '@/components/shared/Seo';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
type BlogPostKey = keyof typeof BLOG_POSTS;
interface BlogPost {
  title: string;
  author: string;
  date: string;
  readTime: string;
  excerpt: string;
  content: string[];
}
export function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const location = useLocation();
  const { t } = useTranslation();
  const postStatic = slug ? BLOG_POSTS[slug as BlogPostKey] : undefined;
  const postData = t(`blog.posts.${slug}`, { returnObjects: true }) as BlogPost;
  if (!postStatic || typeof postData !== 'object' || !postData.title) {
    return <Navigate to="/blog" replace />;
  }
  const breadcrumbItems = [
    { label: t('breadcrumbs.home'), href: '/' },
    { label: t('breadcrumbs.blog'), href: '/blog' },
    { label: postData.title },
  ];
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": postData.title,
    "image": postStatic.image,
    "author": {
      "@type": "Person",
      "name": postData.author
    },
    "publisher": {
      "@type": "Organization",
      "name": "Connect Grid",
      "logo": {
        "@type": "ImageObject",
        "url": "https://connectgrid.com/logo.png"
      }
    },
    "datePublished": postData.date,
    "description": postData.excerpt,
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://connectgrid.com/blog/${slug}`
    }
  };
  const pageUrl = `https://connectgrid.com${location.pathname}`;
  const shareLinks = {
    linkedin: `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(pageUrl)}&title=${encodeURIComponent(postData.title)}`,
    twitter: `https://twitter.com/intent/tweet?url=${encodeURIComponent(pageUrl)}&text=${encodeURIComponent(postData.title)}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(pageUrl)}`,
  };
  return (
    <>
      <Seo
        title={`${postData.title} | Connect Grid Blog`}
        description={postData.excerpt}
        image={postStatic.image}
        type="article"
        author={postData.author}
        schema={articleSchema}
      />
      <div className="bg-background pt-10">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbItems} />
        </div>
      </div>
      <article>
        <header className="py-12 md:py-16 bg-background">
          <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-text-primary dark:text-white">
              {postData.title}
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">{postData.excerpt}</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-muted-foreground text-sm">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4" />
                <span>{postData.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>{new Date(postData.date).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span>{postData.readTime} {t('blog.readTime')}</span>
              </div>
            </div>
          </div>
        </header>
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 relative z-10">
          <img
            src={postStatic.image}
            alt={`${postData.title} Hero Visual`}
            className="rounded-lg shadow-xl w-full aspect-video object-cover"
            loading="lazy"
          />
        </div>
        <div className="py-16 md:py-24">
          <div className="container mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <div className="prose dark:prose-invert max-w-none prose-lg prose-p:text-muted-foreground prose-headings:font-bold prose-headings:text-text-primary prose-a:text-primary hover:prose-a:text-primary-dark prose-strong:text-foreground">
              {postData.content.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
            <Separator className="my-12" />
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-center">
              <h3 className="text-lg font-semibold text-foreground">{t('blog.share')}</h3>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="icon" asChild>
                  <a href={shareLinks.twitter} target="_blank" rel="noopener noreferrer" aria-label="Share on X (Twitter)"><Twitter className="h-5 w-5" /></a>
                </Button>
                <Button variant="outline" size="icon" asChild>
                  <a href={shareLinks.linkedin} target="_blank" rel="noopener noreferrer" aria-label="Share on LinkedIn"><Linkedin className="h-5 w-5" /></a>
                </Button>
                <Button variant="outline" size="icon" asChild>
                  <a href={shareLinks.facebook} target="_blank" rel="noopener noreferrer" aria-label="Share on Facebook"><Facebook className="h-5 w-5" /></a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}