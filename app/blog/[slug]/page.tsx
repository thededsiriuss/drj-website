import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getPostBySlug, getAllPostSlugs, posts } from "@/lib/blog";
import FadeIn from "@/components/ui/FadeIn";
import FinalCTA from "@/components/sections/FinalCTA";

interface Props {
  params: { slug: string };
}

export async function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPostBySlug(params.slug);
  if (!post) return {};
  return {
    title: `${post.title} | Dr. Joshi's Clinic`,
    description: post.excerpt,
    keywords: post.tags.join(", "),
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
    },
  };
}

// Minimal markdown-to-JSX: handles ##, **bold**, - lists, paragraphs
function renderContent(content: string) {
  const lines = content.trim().split("\n");
  const elements: React.ReactNode[] = [];
  let key = 0;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;

    if (line.startsWith("## ")) {
      elements.push(
        <h2
          key={key++}
          className="text-ink font-bold mt-10 mb-4"
          style={{ fontSize: "clamp(20px, 2vw, 26px)" }}
        >
          {line.replace("## ", "")}
        </h2>,
      );
    } else if (line.startsWith("**") && line.endsWith("**")) {
      elements.push(
        <p key={key++} className="text-ink font-bold text-[15px] mt-5 mb-1">
          {line.replace(/\*\*/g, "")}
        </p>,
      );
    } else if (line.startsWith("- ")) {
      elements.push(
        <div key={key++} className="flex items-start gap-2 mb-2">
          <span className="text-forest font-bold mt-1 flex-shrink-0 text-[12px]">
            ✓
          </span>
          <p
            className="text-ink-muted text-[15px] leading-relaxed"
            dangerouslySetInnerHTML={{
              __html: line
                .slice(2)
                .replace(
                  /\*\*(.*?)\*\*/g,
                  '<strong class="text-ink">$1</strong>',
                ),
            }}
          />
        </div>,
      );
    } else {
      elements.push(
        <p
          key={key++}
          className="text-ink-muted text-[15px] leading-relaxed mb-4"
          dangerouslySetInnerHTML={{
            __html: line.replace(
              /\*\*(.*?)\*\*/g,
              '<strong class="text-ink">$1</strong>',
            ),
          }}
        />,
      );
    }
  }
  return elements;
}

export default function BlogPostPage({ params }: Props) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();

  const related = posts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <main>
      {/* Hero */}
      <section className="relative w-full min-h-[480px] flex items-end overflow-hidden">
        <Image
          src={post.image}
          alt={post.title}
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/92 via-black/50 to-black/10" />
        <div className="relative z-10 max-w-[800px] mx-auto px-8 pb-14 pt-28 w-full">
          <FadeIn direction="up">
            <p className="text-[10px] font-bold tracking-[0.15em] text-forest-light uppercase mb-4">
              {post.category}
            </p>
            <h1
              className="text-white leading-tight mb-4"
              style={{ fontSize: "clamp(26px, 3.5vw, 44px)" }}
            >
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-3 text-white/45 text-[12px]">
              <span>Dr. Vyankatesh Joshi</span>
              <span>·</span>
              <span>{post.date}</span>
              <span>·</span>
              <span>{post.readTime}</span>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Article body */}
      <section className="bg-parchment py-section">
        <div className="max-w-[800px] mx-auto px-8">
          <div className="grid lg:grid-cols-[1fr_240px] gap-12 items-start">
            {/* Article */}
            <FadeIn direction="right">
              <div className="prose-like">{renderContent(post.content)}</div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-10 pt-8 border-t border-parchment-border">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] font-semibold text-forest px-3 py-1 rounded-full"
                    style={{
                      background: "var(--forest-muted)",
                      border: "1px solid rgba(45,106,79,0.15)",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </FadeIn>

            {/* Sidebar */}
            <FadeIn
              direction="left"
              delay={0.1}
              className="lg:sticky lg:top-24 flex flex-col gap-5"
            >
              {/* About the author */}
              <div
                className="rounded-xl p-5 bg-white"
                style={{ border: "1px solid var(--parchment-border)" }}
              >
                <p className="text-[10px] font-bold tracking-[0.12em] uppercase text-ink-muted mb-3">
                  Written by
                </p>
                <p className="text-ink font-bold text-[14px] mb-0.5">
                  Dr. Vyankatesh Joshi
                </p>
                <p className="text-ink-muted text-[12px] leading-relaxed">
                  BAMS + MD · 35+ Years · 10,000+ Patients
                </p>
              </div>

              {/* Consult CTA */}
              <div className="rounded-xl p-5 bg-navy">
                <p className="text-white font-bold text-[15px] mb-2">
                  Have questions about your condition?
                </p>
                <p className="text-white/50 text-[12px] mb-4 leading-relaxed">
                  Book a consultation and get a personalised protocol.
                </p>
                <Link
                  href="/contact"
                  className="btn-navy text-[10px] w-full justify-center"
                  style={{ backgroundColor: "white", color: "var(--navy)" }}
                >
                  BOOK NOW
                </Link>
              </div>

              {/* WhatsApp */}
              <a
                href="https://wa.me/919075390753"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl p-4 flex items-center gap-3 transition-colors"
                style={{
                  border: "1px solid var(--parchment-border)",
                  background: "white",
                }}
              >
                <span className="text-[22px]">💬</span>
                <div>
                  <p className="text-ink font-bold text-[13px]">WhatsApp Us</p>
                  <p className="text-ink-muted text-[11px]">+91 90753 90753</p>
                </div>
              </a>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Related posts */}
      <section className="bg-parchment-dark py-section">
        <div className="max-w-site mx-auto px-8">
          <FadeIn direction="up" className="mb-10">
            <div className="eyebrow-pill w-fit mb-4">
              <span className="text-forest text-[10px]">✦</span>
              <span className="eyebrow-text text-forest">Continue Reading</span>
            </div>
            <h2
              className="text-ink font-bold"
              style={{ fontSize: "clamp(22px, 2.5vw, 32px)" }}
            >
              Related articles
            </h2>
          </FadeIn>
          <div className="grid sm:grid-cols-3 gap-5">
            {related.map((p, i) => (
              <FadeIn key={p.slug} direction="up" delay={i * 0.08}>
                <Link href={`/blog/${p.slug}`} className="group block h-full">
                  <div
                    className="bg-white rounded-2xl overflow-hidden h-full flex flex-col group-hover:shadow-md transition-shadow"
                    style={{ border: "1px solid var(--parchment-border)" }}
                  >
                    <div className="relative h-[160px] overflow-hidden">
                      <Image
                        src={p.image}
                        alt={p.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-5 flex flex-col flex-1">
                      <p className="text-[10px] font-bold tracking-[0.15em] text-forest uppercase mb-2">
                        {p.category}
                      </p>
                      <h3 className="text-ink font-bold text-[14px] leading-snug flex-1">
                        {p.title}
                      </h3>
                      <p className="text-ink-muted text-[11px] mt-3">
                        {p.readTime}
                      </p>
                    </div>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </main>
  );
}
