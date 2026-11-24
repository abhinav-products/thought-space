import type { Article } from "@/features/feed/types/blog-card.types";
import { Bookmark } from "lucide-react";

interface BlogCardHeaderProps {
  article: Article
}

const BlogCardHeader = ({ article }: BlogCardHeaderProps) => {
  return (
    <div className="mb-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="flex size-9 items-center justify-center rounded-full bg-muted text-xs font-semibold">
          {article.initials}
        </div>

        <div>
          <p className="text-xs font-medium">{article.author}</p>
          <p className="text-xs text-muted-foreground">{article.date}</p>
        </div>
      </div>

      <button
        aria-label="Bookmark article"
        className="rounded-md p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
      >
        <Bookmark className="size-4" />
      </button>
    </div>
  );
};

export default BlogCardHeader;
