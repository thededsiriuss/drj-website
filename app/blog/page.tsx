import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { posts } from "@/lib/blog";
import FadeIn from "@/components/ui/FadeIn";
import FinalCTA from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "Ayurveda Health Blog | Dr. Joshi's Clinic",
  description:
    "Expert articles on Ayurvedic treatment for kidney disease, diabetes, cancer care, Panchkarma, and chronic conditions. Written by Dr. Vyankatesh Joshi.",
  keywords:
    "Ayurveda blog, kidney health Ayurveda, Panchkarma explained, diabetes Ayurveda, Dr Joshi articles",
};

export default function BlogPage() {
  const [featured, ...rest] = posts;

  return (
    <main>
      {/* Hero */}
      <section
        className="relative overflow-hidden py-24 lg:py-28"
        style={{
          background: "linear-gradient(160deg, #081524 0%, #1B3A6B 100%)",
        }}
      >
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 max-w-site mx-auto px-8 text-center">
          <FadeIn direction="up">
            <div className="eyebrow-pill--light mx-auto w-fit mb-7">
              <span className="text-forest-light text-[10px]">✦</span>
              <span className="eyebrow-text text-white/80">
                Knowledge Library
              </span>
            </div>
            <h1
              className="text-white mb-5"
              style={{ fontSize: "clamp(36px, 5vw, 58px)" }}
            >
              Ayurveda, explained.
            </h1>
            <p className="text-white/50 text-[16px] max-w-[460px] mx-auto leading-relaxed">
              Evidence-grounded articles on chronic disease, Ayurvedic
              treatment, and what healing actually looks like.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Featured post */}
      <section className="bg-parchment py-section">
        <div className="max-w-site mx-auto px-8">
          <FadeIn direction="up" className="mb-10">
            <div className="eyebrow-pill w-fit mb-3">
              <span className="text-forest text-[10px]">✦</span>
              <span className="eyebrow-text text-forest">Featured</span>
            </div>
          </FadeIn>

          <FadeIn direction="up" delay={0.05}>
            <Link href={`/blog/${featured.slug}`} className="group block">
              <div
                className="grid lg:grid-cols-[1fr_420px] rounded-2xl overflow-hidden bg-white group-hover:shadow-lg transition-shadow duration-300"
                style={{ border: "1px solid var(--parchment-border)" }}
              >
                <div className="relative h-[280px] lg:h-auto overflow-hidden">
                  <Image
                    src={featured.image}
                    alt={featured.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-8 lg:p-10 flex flex-col justify-center">
                  <p className="text-[10px] font-bold tracking-[0.15em] text-forest uppercase mb-3">
                    {featured.category}
                  </p>
                  <h2
                    className="text-ink font-bold leading-snug mb-4"
                    style={{ fontSize: "clamp(20px, 2vw, 26px)" }}
                  >
                    {featured.title}
                  </h2>
                  <p className="text-ink-muted text-[14px] leading-relaxed mb-6">
                    {featured.excerpt}
                  </p>
                  <div className="flex items-center gap-4">
                    <span className="text-ink-muted text-[12px]">
                      {featured.date}
                    </span>
                    <span className="text-parchment-border">·</span>
                    <span className="text-ink-muted text-[12px]">
                      {featured.readTime}
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* All posts */}
      <section className="bg-parchment-dark py-section">
        <div className="max-w-site mx-auto px-8">
          <FadeIn direction="up" className="mb-10">
            <div className="eyebrow-pill w-fit mb-3">
              <span className="text-forest text-[10px]">✦</span>
              <span className="eyebrow-text text-forest">All Articles</span>
            </div>
          </FadeIn>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {rest.map((post, i) => (
              <FadeIn key={post.slug} direction="up" delay={i * 0.08}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group block h-full"
                >
                  <div
                    className="bg-white rounded-2xl overflow-hidden flex flex-col h-full group-hover:shadow-md transition-shadow duration-300"
                    style={{ border: "1px solid var(--parchment-border)" }}
                  >
                    <div className="relative h-[200px] overflow-hidden">
                      <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-6 flex flex-col flex-1">
                      <p className="text-[10px] font-bold tracking-[0.15em] text-forest uppercase mb-2">
                        {post.category}
                      </p>
                      <h3 className="text-ink font-bold text-[16px] leading-snug mb-3 flex-1">
                        {post.title}
                      </h3>
                      <p className="text-ink-muted text-[13px] leading-relaxed mb-5 line-clamp-2">
                        {post.excerpt}
                      </p>
                      <div className="flex items-center gap-3 pt-4 border-t border-parchment-border">
                        <span className="text-ink-muted text-[11px]">
                          {post.date}
                        </span>
                        <span className="text-parchment-border">·</span>
                        <span className="text-ink-muted text-[11px]">
                          {post.readTime}
                        </span>
                      </div>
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
