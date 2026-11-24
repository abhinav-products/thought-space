import { PenLine, Sparkles, TrendingUp } from "lucide-react";
import { Link } from "react-router";

const FeedSidebar = () => {
  const suggestedAuthors = [
    { name: "Sarah Chen", username: "@sarahchen", initials: "SC" },
    { name: "Daniel Kim", username: "@danielkim", initials: "DK" },
    { name: "Alex Morgan", username: "@alexmorgan", initials: "AM" },
  ];
  return (
    <aside className="hidden space-y-7 lg:block">
      {/* Welcome card */}
      <div className="rounded-xl border bg-card p-5">
        <div className="mb-3 flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <Sparkles className="size-5" />
        </div>

        <h3 className="font-semibold">Make space for ideas.</h3>

        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Have something worth sharing? Start writing and share your perspective
          with the community.
        </p>

        <Link
          to="/write"
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
        >
          <PenLine className="size-4" />
          Write an article
        </Link>
      </div>

      {/* Suggested authors */}
      <div className="rounded-xl border bg-card p-5">
        <div className="mb-5 flex items-center justify-between">
          <h3 className="text-sm font-semibold">People to follow</h3>
          {/* <button className="text-xs text-muted-foreground hover:text-foreground">
                See all
              </button> */}
        </div>

        <div className="space-y-4">
          {suggestedAuthors.map((author) => (
            <div key={author.username} className="flex items-center gap-3">
              <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-semibold">
                {author.initials}
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{author.name}</p>
                <p className="text-xs text-muted-foreground">
                  {author.username}
                </p>
              </div>

              <button className="rounded-full border px-3 py-1.5 text-xs font-medium transition-colors hover:bg-muted">
                Follow
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Trending topics */}
      <div className="rounded-xl border bg-card p-5">
        <div className="mb-5 flex items-center gap-2">
          <TrendingUp className="size-4 text-primary" />
          <h3 className="font-semibold">Trending topics</h3>
        </div>

        <div className="space-y-4">
          {[
            "Web Development",
            "Artificial Intelligence",
            "UI/UX Design",
            "Productivity",
          ].map((topic, index) => (
            <Link key={topic} to="/explore" className="group block">
              <p className="text-sm font-medium transition-colors group-hover:text-primary">
                #{topic.replaceAll(" ", "")}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                {["1.2k", "980", "740", "520"][index]} articles
              </p>
            </Link>
          ))}
        </div>

        {/* <Link
              to="/explore"
              className="mt-5 flex items-center gap-1 text-sm font-medium text-primary hover:underline"
            >
              Explore all topics
              <ArrowRight className="size-3.5" />
            </Link> */}
      </div>

      {/* Footer */}
      <footer className="flex flex-wrap gap-x-4 gap-y-2 px-1 text-xs text-muted-foreground">
        <Link to="/terms" className="hover:text-foreground">
          Terms
        </Link>
        <Link to="/privacy" className="hover:text-foreground">
          Privacy
        </Link>
        <span>© 2026 Thought Space</span>
      </footer>
    </aside>
  );
};

export default FeedSidebar;
