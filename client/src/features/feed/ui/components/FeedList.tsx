import BlogCard from "@/features/feed/ui/components/BlogCard";
import { ArrowRight, Flame } from "lucide-react";

const FeedList = () => {
  const articles = [
    {
      id: 1,
      title: "The Art of Building Things That Last",
      description:
        "Why focusing on fundamentals, consistency, and thoughtful decisions matters more than chasing the latest trends.",
      author: "Alex Morgan",
      initials: "AM",
      date: "Nov 17, 2026",
      readTime: "6 min read",
      category: "Personal Growth",
      likes: 124,
      comments: 18,
      featured: true,
    },
    {
      id: 2,
      title: "Understanding React Beyond the Basics",
      description:
        "A practical look at how React actually works, from reconciliation to component architecture and state management.",
      author: "Sarah Chen",
      initials: "SC",
      date: "Nov 16, 2026",
      readTime: "8 min read",
      category: "Programming",
      likes: 89,
      comments: 12,
      featured: false,
    },
    {
      id: 3,
      title: "Designing Interfaces for Real People",
      description:
        "Good design isn't just about looking beautiful. It's about making complex interactions feel natural and effortless.",
      author: "Daniel Kim",
      initials: "DK",
      date: "Nov 15, 2026",
      readTime: "5 min read",
      category: "Design",
      likes: 67,
      comments: 9,
      featured: false,
    },
  ];

  return (
    <section className="min-w-0">
      <div className="mb-5 flex items-center justify-between">
        <div className="flex items-center gap-1">
          <Flame className="size-4 text-primary" />
          <h2 className="font-semibold">Recommended for you</h2>
        </div>

        <button className="text-sm text-muted-foreground transition-colors hover:text-foreground">
          Latest
        </button>
      </div>

      {/* Article cards */}
      <div className="space-y-5">
        {articles.map((article) => (
          <BlogCard article={article} />
        ))}
      </div>

      <button className="mt-7 flex w-full items-center justify-center gap-2 rounded-lg border py-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
        Load more articles
        <ArrowRight className="size-4" />
      </button>
    </section>
  );
};

export default FeedList;
