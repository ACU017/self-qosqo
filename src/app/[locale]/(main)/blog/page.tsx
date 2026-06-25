import { Link } from "@/i18n/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import { getPosts } from "@/lib/posts";
import styles from "./page.module.css";
import Contact from "@/components/sections/home/Contact";
import Button from "@/components/ui/Button";
import Pill from "@/components/ui/Pill";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getTranslations } from "next-intl/server";

const POSTS_PER_PAGE = 5;
export const CATEGORIES = [
  "All",
  "Security",
  "Device Lifecycle",
  "IT Management",
  "Web Development",
  "Partnerships",
  "GDPR & Compliance",
] as const;

export type Category = (typeof CATEGORIES)[number];

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ page?: string; category?: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "MetaData" });

  return {
    title: "QOSQO IT - Blog",
    description: t("blogDescription"),
  };
}

export default async function BlogPage({ params, searchParams }: Props) {
  const { locale } = await params;
  const { page, category } = await searchParams;

  const t = await getTranslations("Blog");

  const currentCategory = category || "All";
  const currentPage = Math.max(1, parseInt(page || "1", 10));

  let allPosts = getPosts(locale);

  if (currentCategory !== "All") {
    allPosts = allPosts.filter((post) =>
      post.categories?.includes(currentCategory),
    );
  }

  const totalPages = Math.max(1, Math.ceil(allPosts.length / POSTS_PER_PAGE));
  const start = (currentPage - 1) * POSTS_PER_PAGE;
  const pagePosts = allPosts.slice(start, start + POSTS_PER_PAGE);
  const featured = pagePosts[0];
  const rest = pagePosts.slice(1);

  return (
    <>
      <section className={styles.sectionContainer}>
        <div className={styles.headerContainer}>
          <h1>{t("title")}</h1>
          <h2>{t("subtitle")}</h2>
        </div>

        {/* --- FILTERS --- */}
        <div className={styles.filtersContainer}>
          {CATEGORIES.map((cat) => (
            <Pill
              key={cat}
              label={t(`categories.${cat}`)}
              href={{
                pathname: "/blog",
                query: { category: cat, page: 1 },
              }}
              isActive={currentCategory === cat}
            />
          ))}
        </div>

        {/* --- POST LAYOUT AND SIDE BAR  --- */}
        <div className={styles.contentContainer}>
          {allPosts.length === 0 ? (
            <p className={styles.emptyMessage}>{t("emptyMsg")}</p>
          ) : (
            <div className={styles.layout}>
              {/* --- POSTS LAYOUT --- */}
              <div className={styles.mainColumn}>
                {featured && (
                  <div className={styles.featuredCard}>
                    {featured.heroImage && (
                      <Image
                        src={featured.heroImage}
                        alt={featured.title}
                        width={1200}
                        height={600}
                        className={styles.featuredImage}
                      />
                    )}
                    <div className={styles.featuredContent}>
                      <p className={styles.date}>
                        {featured.date} · {featured.readTime}
                      </p>
                      <h3 className={styles.featuredTitle}>{featured.title}</h3>
                      <p className={styles.excerpt}>{featured.excerpt}</p>
                      <div className={styles.featuredFooter}>
                        {featured.author && (
                          <div className={styles.author}>
                            {featured.authorImage && (
                              <Image
                                src={featured.authorImage}
                                alt={featured.author}
                                width={90}
                                height={90}
                                className={styles.authorImage}
                              />
                            )}
                            <div className={styles.authorInfo}>
                              <p className={styles.authorName}>
                                {featured.author}
                              </p>
                              {featured.authorRole && (
                                <p className={styles.authorRole}>
                                  {featured.authorRole}
                                </p>
                              )}
                            </div>
                          </div>
                        )}
                        <Button
                          variant="primary"
                          href={`/blog/${featured.slug}`}
                          className={styles.readBtn}
                        >
                          {t("readMore")}
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
                {/* --- POST GRID --- */}
                <div className={styles.postGrid}>
                  {rest.map((post) => (
                    <Link
                      key={post.slug}
                      href={`/blog/${post.slug}`}
                      className={styles.postLink}
                    >
                      <div className={styles.card}>
                        {post.heroImage && (
                          <Image
                            src={post.heroImage}
                            alt={post.title}
                            width={800}
                            height={400}
                            className={styles.image}
                          />
                        )}
                        <div className={styles.gridContent}>
                          <p className={styles.date}>
                            {post.date} · {post.readTime}
                          </p>
                          <h3 className={styles.postTitle}>{post.title}</h3>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>

                {/* --- PAGINATION --- */}
                <div className={styles.pagination}>
                  <Link
                    href={{
                      pathname: "/blog",
                      query: {
                        category: currentCategory,
                        page: currentPage - 1,
                      },
                    }}
                    className={`${styles.pageBtn} ${currentPage === 1 ? styles.disabled : ""}`}
                  >
                    <ChevronLeft size={16} />
                  </Link>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                    (p) => (
                      <Link
                        key={p}
                        href={{
                          pathname: "/blog",
                          query: { category: currentCategory, page: p },
                        }}
                        className={`${styles.pageBtn} ${p === currentPage ? styles.activePage : ""}`}
                      >
                        {p}
                      </Link>
                    ),
                  )}
                  <Link
                    href={{
                      pathname: "/blog",
                      query: {
                        category: currentCategory,
                        page: currentPage + 1,
                      },
                    }}
                    className={`${styles.pageBtn} ${currentPage === totalPages ? styles.disabled : ""}`}
                  >
                    <ChevronRight size={16} />
                  </Link>
                </div>
              </div>

              {/* ---SIDE BAR --- */}
              <aside className={styles.sideContainer}>
                {/* --- OTHER POSTS --- */}
                <div className={styles.sideBox}>
                  <h4 className={styles.sideBoxTitle}>{t("popular")}</h4>
                  <div className={styles.sideList}>
                    {allPosts.slice(0, 3).map((post) => (
                      <Link
                        key={post.slug}
                        href={`/blog/${post.slug}`}
                        className={styles.postLink}
                      >
                        <div className={styles.sideItem}>
                          {post.heroImage && (
                            <Image
                              src={post.heroImage}
                              alt={post.title}
                              width={80}
                              height={80}
                              className={styles.sideImage}
                            />
                          )}
                          <div className={styles.sideInfo}>
                            <p className={styles.sideTitle}>{post.title}</p>
                            <p className={styles.date}>{post.date}</p>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
                {/* --- HEALTH CHECK   --- */}
                <div className={styles.bottomContainer}>
                  <h4>{t("subtitleB")}</h4>
                  <p>{t("text")}</p>
                  <Button
                    variant="secondary"
                    href="/health-check"
                    className={styles.ctaBtn}
                  >
                    {t("healthCheck")}
                  </Button>
                </div>
              </aside>
            </div>
          )}
        </div>
      </section>
           {/* --- CONTACT FORM (its a section but itself so do not move from here) --- */}
      <Contact />
    </>
  );
}
