import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { articles, getArticle } from "@/data/catalog";
import { Eyebrow, PageFrame, SectionHeading } from "@/components/Storefront";

export function JournalPage() {
  return <PageFrame>
    <section className="page-hero"><Eyebrow>Notes from the house</Eyebrow><h1>Good rooms begin<br />with <em>good questions.</em></h1><p>Thoughtful notes on layout, materials, delivery, and the small decisions that make a room feel unmistakably your own.</p></section>
    <div className="article-grid journal-grid" style={{ marginBottom: 95 }}>{articles.map((article, index) => <Link href={`/journal/${article.slug}`} className="article-card" key={article.slug}><div className="article-image"><img src={article.image} alt={article.title} loading="lazy" /><span className="article-index">0{index + 1}</span></div><span className="article-category">{article.category} <span>·</span> {article.read}</span><h3>{article.title}</h3><p className="article-excerpt">{article.excerpt}</p><span className="text-link">Read the story <ArrowRight size={14} /></span></Link>)}</div>
  </PageFrame>;
}

export function ArticlePage({ slug }: { slug: string }) {
  const article = getArticle(slug);
  if (!article) return <PageFrame><div className="static-content"><Eyebrow>Journal</Eyebrow><h1>That story is not in the journal.</h1><Link className="text-link" href="/journal">Browse journal <ArrowRight size={15} /></Link></div></PageFrame>;
  return <PageFrame>
    <section className="article-hero"><div><Eyebrow>{article.category} · {article.read}</Eyebrow><h1>{article.title}</h1><p>{article.excerpt}</p></div><div className="article-hero-image"><img src={article.image} alt={article.title} /></div></section>
    <article className="article-body">{article.sections.map((section, index) => <p key={index}>{section}</p>)}<img className="editorial-image-wide" src="/catalog/materials.jpg" alt="Travertine stone, linen, olive wool, and stoneware ceramic palette" /><p>Every Casa Grata room study follows the same discipline: begin with how you move through the space, measure clearances honestly, and choose pieces whose materials age with quiet warmth.</p><div style={{ display: "flex", gap: 22, flexWrap: "wrap" }}><Link className="text-link" href="/looks">Explore the Lookbook <ArrowRight size={14} /></Link><Link className="text-link" href="/styling">Request complimentary styling <ArrowRight size={14} /></Link></div></article>
    <section className="section-block"><SectionHeading kicker="Keep reading" title="More notes from the house." link="/journal" linkText="All journal stories" /><div className="article-grid">{articles.filter((item) => item.slug !== article.slug).slice(0, 3).map((item, index) => <Link href={`/journal/${item.slug}`} className="article-card" key={item.slug}><div className="article-image"><img src={item.image} alt={item.title} loading="lazy" /><span className="article-index">0{index + 1}</span></div><span className="article-category">{item.category} · {item.read}</span><h3>{item.title}</h3><span className="text-link">Read the story <ArrowRight size={14} /></span></Link>)}</div></section>
  </PageFrame>;
}
