import type { Article } from "@/features/feed/types/blog-card.types";
import { ArrowRight, Heart, MessageCircle } from "lucide-react";
import { Link } from "react-router";

interface BlogCardFooterProps {
  article: Article;
}

const BlogCardFooter = ({ article }: BlogCardFooterProps) => {
  return (
    <div className="mt-5 flex items-center gap-5 border-t pt-4 text-xs text-muted-foreground">
      <button className="flex items-center gap-1.5 transition-colors">
        <Heart className="size-4" />
        {article.likes}
      </button>

      <button className="flex items-center gap-1.5 transition-colors">
        <MessageCircle className="size-4" />
        {article.comments}
      </button>

      <Link
        to={`/blog/${article.id}`}
        className="group mr-4 ml-auto flex items-center gap-1 font-medium text-muted-foreground hover:text-primary"
      >
        Read article
        <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-2" />
      </Link>
    </div>
  );
};

export default BlogCardFooter;
