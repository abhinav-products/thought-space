import type { Article } from "@/features/feed/types/blog-card.types";
import { Link } from "react-router";

interface BlogCardCenterProps {
  article: Article;
}

const BlogCardCenter = ({ article }: BlogCardCenterProps) => {
  return (
    <Link to={`/blog/${article.id}`} className="flex justify-between">
      <div>
        <h3 className="mb-2 text-2xl font-semibold tracking-tight transition-colors group-hover:text-primary">
          {article.title}
        </h3>

        <p className="text-md leading-6 tracking-wider text-muted-foreground">
          {article.description}
        </p>
      </div>
      <div className="h-32 w-72 rounded-sm bg-neutral-100 dark:bg-neutral-800"></div>
    </Link>
  );
};

export default BlogCardCenter;
