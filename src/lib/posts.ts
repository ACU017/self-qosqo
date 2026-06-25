import fs from "fs";
import path from "path";
import matter from "gray-matter";

// base directory
const BLOG_DIR = path.join(process.cwd(), "content/blog");

export type Post = {
  slug: string;       
  title: string;
  date: string;       
  excerpt: string;
  heroImage?: string;
  author?: string;
  authorRole?: string;
  authorImage?: string;
  readTime?: string;  
  categories?: string[];
  content?: string;   
};

// converts "2026-08-01" → "August 1, 2026"
function formatDate(date: string): string {
  if (!date) return "";
  const [year, month, day] = date.split('-').map(Number);
  return new Date(year, month - 1, day).toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

// reading time based on word count at 200 words per minute
function calculateReadTime(content: string): string {
  const wordsPerMinute = 200;
  const words = content.trim().split(/\s+/).length;
  const minutes = Math.ceil(words / wordsPerMinute);
  return `${minutes} min read`;
}


// returns ALL posts for the listing page (/blog/page.tsx).


export function getPosts(locale: string = "en"): Post[] {
  const dir = path.join(BLOG_DIR, locale);
  const enDir = path.join(BLOG_DIR, "en");

  // use the locale folder if it exists and has files, otherwise use English
  const dirToRead = fs.existsSync(dir) && fs.readdirSync(dir).length > 0 ? dir : enDir;
  
  if (!fs.existsSync(dirToRead)) return [];

  const files = fs.readdirSync(dirToRead);

  return files
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => {
      // the slug is just the filename without the .mdx extension
      const slug = file.replace(".mdx", "");

      // - data: the frontmatter object (title, date, author, etc.)
      // - content: everything below the closing ---
      const source = fs.readFileSync(path.join(dirToRead, file), "utf-8");
      const { data, content } = matter(source);

      return {
        slug,
        title: data.title || "Untitled",
        date: formatDate(data.date),
        excerpt: data.excerpt || "",
        heroImage: data.heroImage,
        author: data.author,
        authorRole: data.authorRole,
        authorImage: data.authorImage,
        readTime: calculateReadTime(content),
        categories: data.categories || [],
        // content is intentionally excluded here 
      };
    })
    // sort newest first by parsing the formatted date string back to a timestamp
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}


// returns ONE post by slug, including the full MDX content body (/blog/[slug]/page.tsx)

export function getPost(slug: string, locale: string = "en") {
  const dir = path.join(BLOG_DIR, locale);
  const enDir = path.join(BLOG_DIR, "en");

  const localePath = path.join(dir, `${slug}.mdx`);
  const enPath = path.join(enDir, `${slug}.mdx`);

  // prefer the locale version; fall back to English if not found
  const filePath = fs.existsSync(localePath) ? localePath : enPath;

  if (!fs.existsSync(filePath)) {
    return null;
  }

  const source = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(source);

  return {
    slug,
    title: data.title || "Untitled",
    date: formatDate(data.date),
    excerpt: data.excerpt || "",
    heroImage: data.heroImage,
    author: data.author,
    authorRole: data.authorRole,
    authorImage: data.authorImage,
    readTime: calculateReadTime(content),
    categories: data.categories || [],
    content, 
  };
}