import type { Article } from "@/features/feed/types/blog-card.types";
import BlogCardCenter from "@/features/feed/ui/components/blog-card/BlogCardCenter";
import BlogCardFooter from "@/features/feed/ui/components/blog-card/BlogCardFooter";
import BlogCardHeader from "@/features/feed/ui/components/blog-card/BlogCardHeader";

interface BlogCardProps {
  article: Article;
}

const BlogCard = ({ article }: BlogCardProps) => {
  return (
    <article
      key={article.id}
      className="group rounded-xl border border-muted-foreground/10 bg-card p-5 transition-colors hover:border-muted-foreground/20 sm:p-6"
    >
      <BlogCardHeader article={article} />
      <BlogCardCenter article={article} />
      <BlogCardFooter article={article} />
    </article>
  );
};

export default BlogCard;
