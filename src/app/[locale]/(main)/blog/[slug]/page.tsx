import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost, getPosts } from "@/lib/posts";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import styles from "./page.module.css";
import Button from "@/components/ui/Button";
import { getTranslations } from "next-intl/server";
import Contact from "@/components/sections/home/Contact";
import Pill from "@/components/ui/Pill";
import { CATEGORIES, type Category } from "../page";

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = getPost(slug, locale);

  return {
    title: `${post?.title || "Blog"} | QOSQO IT`,
    description: post?.excerpt || "Read our latest IT insights.",
  };
}

// Generates paths for all languages and all posts at build time
export async function generateStaticParams() {
  const locales = ["en", "es", "de"];
  const paths = [];

  for (const locale of locales) {
    const posts = getPosts(locale);
    for (const post of posts) {
      paths.push({ locale, slug: post.slug });
    }
  }
  return paths;
}

export default async function PostPage({ params }: Props) {
  const { locale, slug } = await params;
  const post = getPost(slug, locale);

  const t = await getTranslations("Blog");

  // If file is not found in requested locale or English fallback
  if (!post) {
    notFound();
  }

  const allPosts = getPosts(locale);

  return (
    <>
      <section className={styles.sectionContainer}>
        {/* ---HERO--- */}
        <div className={styles.headerContainer}>
          <div className={styles.info}>
            {post.categories?.map((cat: string) => {
              const isValidCategory = (
                CATEGORIES as readonly string[]
              ).includes(cat);
              const categoryKey = isValidCategory ? (cat as Category) : "All";

              return (
                <Pill
                  key={cat}
                  label={t(`categories.${categoryKey}`)}
                  variant="secondary"
                />
              );
            })}
            {post.categories && post.categories.length > 0 && (
              <span className={styles.separator}> · </span>
            )}
            <span>{post.date}</span>
            <span className={styles.separator}>·</span>
            <span> {post.readTime}</span>
          </div>

          <div className={styles.headerContent}>
            <h1>{post.title}</h1>
            <p>{post.excerpt}</p>
          </div>

          <div className={styles.author}>
            <Image
              src={post.authorImage}
              alt={post.author}
              width={90}
              height={90}
              className={styles.authorImage}
            />
            <div className={styles.authorInfo}>
              <p className={styles.authorName}>{post.author}</p>
              <p className={styles.authorRole}>{post.authorRole}</p>
            </div>
          </div>
        </div>

        {/* ---LAYOUT AND SIDE BAR--- */}
        <div className={styles.layout}>
          {/* ---ACTUAL BLOG CONTENT--- */}
          <div className={styles.contentContainer}>
            {post.heroImage && (
              <Image
                src={post.heroImage}
                alt={post.title}
                width={1200}
                height={600}
                className={styles.hero}
                priority
              />
            )}

            <article className={styles.prose}>
              <MDXRemote
                source={post.content || ""}
                options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
              />
            </article>
          </div>

          {/* ---SIDE BAR--- */}
          <aside className={styles.sideContainer}>
            {/* ---OTHER PPOST--- */}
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
            {/* ---HEALTH CHECK--- */}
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
      </section>
      {/* --- CONTACT FORM (its a section but itself so do not move from here) --- */}
      <Contact />
    </>
  );
}
