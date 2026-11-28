// import { useState } from "react";
// import { Link } from "react-router";
// import {
// ArrowRight,
// Bookmark,
// Clock3,
// Flame,
// Heart,
// MessageCircle,
// Search,
// Sparkles,
// TrendingUp,
// } from "lucide-react";

// const categories = [
//   "All",
//   "Technology",
//   "Programming",
//   "Design",
//   "Productivity",
//   "Business",
//   "Personal Growth",
// ];

// const articles = [
//   {
//     id: 1,
//     title: "The Art of Building Things That Last",
//     description:
//       "Why focusing on fundamentals, consistency, and thoughtful decisions matters more than chasing the latest trends.",
//     author: "Alex Morgan",
//     initials: "AM",
//     date: "Nov 17, 2026",
//     readTime: "6 min read",
//     category: "Personal Growth",
//     likes: 124,
//     comments: 18,
//     featured: true,
//   },
//   {
//     id: 2,
//     title: "Understanding React Beyond the Basics",
//     description:
//       "A practical look at how React actually works, from reconciliation to component architecture and state management.",
//     author: "Sarah Chen",
//     initials: "SC",
//     date: "Nov 16, 2026",
//     readTime: "8 min read",
//     category: "Programming",
//     likes: 89,
//     comments: 12,
//     featured: false,
//   },
//   {
//     id: 3,
//     title: "Designing Interfaces for Real People",
//     description:
//       "Good design isn't just about looking beautiful. It's about making complex interactions feel natural and effortless.",
//     author: "Daniel Kim",
//     initials: "DK",
//     date: "Nov 15, 2026",
//     readTime: "5 min read",
//     category: "Design",
//     likes: 67,
//     comments: 9,
//     featured: false,
//   },
//   {
//     id: 4,
//     title: "What AI Means for the Future of Development",
//     description:
//       "Exploring how AI tools are changing software development and what developers should focus on next.",
//     author: "Jessica Lee",
//     initials: "JL",
//     date: "Nov 14, 2026",
//     readTime: "7 min read",
//     category: "Technology",
//     likes: 203,
//     comments: 31,
//     featured: false,
//   },
//   {
//     id: 5,
//     title: "Building Better Habits as a Developer",
//     description:
//       "Small changes to your daily workflow that can make a significant difference in your long-term growth.",
//     author: "Michael Scott",
//     initials: "MS",
//     date: "Nov 13, 2026",
//     readTime: "4 min read",
//     category: "Productivity",
//     likes: 56,
//     comments: 7,
//     featured: false,
//   },
// ];

// const trendingTopics = [
//   { name: "Web Development", articles: "1.2k" },
//   { name: "Artificial Intelligence", articles: "980" },
//   { name: "UI/UX Design", articles: "740" },
//   { name: "Productivity", articles: "520" },
//   { name: "Startups", articles: "390" },
// ];

const ExplorePage = () => {
  // const [activeCategory, setActiveCategory] = useState("All");
  // const [searchQuery, setSearchQuery] = useState("");

  // const filteredArticles = articles.filter((article) => {
  //   const matchesCategory =
  //     activeCategory === "All" || article.category === activeCategory;

  //   const matchesSearch =
  //     article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
  //     article.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
  //     article.author.toLowerCase().includes(searchQuery.toLowerCase());

  //   return matchesCategory && matchesSearch;
  // });

  // const featuredArticle = articles.find((article) => article.featured);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-7xl px-5 py-10 md:px-8">
        {/* Page heading */}
        {/* <section className="mb-10">
          <div className="mb-3 flex items-center gap-2 text-sm font-medium text-primary">
            <CompassIcon />
            Discover something new
          </div>

          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
            Explore ideas.
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground md:text-base">
            Discover stories, perspectives and ideas from people around the
            world. Find something interesting to read.
          </p>
        </section> */}

        {/* Search */}
        {/* <section className="mb-10">
          <div className="relative max-w-2xl">
            <Search className="absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search articles, topics or authors..."
              className="h-12 w-full rounded-xl border bg-card pr-4 pl-12 text-sm transition-colors outline-none placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-ring/20"
            />
            <kbd className="absolute top-1/2 right-4 hidden -translate-y-1/2 rounded border bg-muted px-2 py-1 text-xs text-muted-foreground sm:block">
              ⌘ K
            </kbd>
          </div>
        </section> */}

        {/* Featured article */}
        {/* {featuredArticle && !searchQuery && activeCategory === "All" && (
          <section className="mb-12">
            <div className="mb-4 flex items-center gap-2">
              <Sparkles className="size-4 text-primary" />
              <h2 className="text-sm font-semibold">Editor's pick</h2>
            </div>

            <Link
              to={`/blog/${featuredArticle.id}`}
              className="group block overflow-hidden rounded-2xl border bg-card transition-colors hover:border-muted-foreground/40"
            >
              <div className="grid md:grid-cols-[1.1fr_1fr]">
                <div className="flex min-h-64 items-center justify-center bg-muted p-8 md:min-h-80">
                  <div className="max-w-sm space-y-4 text-center">
                    <Sparkles className="mx-auto size-10 text-muted-foreground/50" />
                    <p className="text-sm text-muted-foreground">
                      Featured story
                    </p>
                  </div>
                </div>

                <div className="flex flex-col justify-center p-7 md:p-10">
                  <span className="mb-5 w-fit rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                    {featuredArticle.category}
                  </span>

                  <h2 className="text-2xl font-bold tracking-tight transition-colors group-hover:text-primary md:text-3xl">
                    {featuredArticle.title}
                  </h2>

                  <p className="mt-4 text-sm leading-7 text-muted-foreground">
                    {featuredArticle.description}
                  </p>

                  <div className="mt-7 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex size-9 items-center justify-center rounded-full bg-muted text-xs font-semibold">
                        {featuredArticle.initials}
                      </div>
                      <div>
                        <p className="text-sm font-medium">
                          {featuredArticle.author}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {featuredArticle.date}
                        </p>
                      </div>
                    </div>

                    <span className="flex items-center gap-2 text-sm font-medium text-primary">
                      Read story <ArrowRight className="size-4" />
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          </section>
        )} */}

        {/* Main content and sidebar */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_280px]">
          <section className="min-w-0">
            {/* Category filters */}
            {/* <div className="mb-7">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-semibold">Browse articles</h2>
                <span className="text-xs text-muted-foreground">
                  {filteredArticles.length} articles
                </span>
              </div>

              <div className="flex gap-2 overflow-x-auto pb-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setActiveCategory(category)}
                    className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                      activeCategory === category
                        ? "bg-primary text-primary-foreground"
                        : "border bg-background text-muted-foreground hover:bg-muted hover:text-foreground"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div> */}

            {/* Article list */}
            {/* <div className="space-y-5">
              {filteredArticles.length > 0 ? (
                filteredArticles.map((article) => (
                  <article
                    key={article.id}
                    className="group rounded-xl border bg-card p-5 transition-colors hover:border-muted-foreground/40 sm:p-6"
                  >
                    <div className="mb-4 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex size-9 items-center justify-center rounded-full bg-muted text-xs font-semibold">
                          {article.initials}
                        </div>

                        <div>
                          <p className="text-sm font-medium">
                            {article.author}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {article.date}
                          </p>
                        </div>
                      </div>

                      <button
                        aria-label="Bookmark article"
                        className="rounded-md p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                      >
                        <Bookmark className="size-4" />
                      </button>
                    </div>

                    <Link to={`/blog/${article.id}`} className="block">
                      <div className="mb-3 flex items-center gap-2">
                        <span className="rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground">
                          {article.category}
                        </span>
                        <span className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Clock3 className="size-3" />
                          {article.readTime}
                        </span>
                      </div>

                      <h3 className="mb-2 text-xl font-semibold tracking-tight transition-colors group-hover:text-primary">
                        {article.title}
                      </h3>

                      <p className="text-sm leading-6 text-muted-foreground">
                        {article.description}
                      </p>
                    </Link>

                    <div className="mt-5 flex items-center gap-5 border-t pt-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1.5">
                        <Heart className="size-4" />
                        {article.likes}
                      </span>

                      <span className="flex items-center gap-1.5">
                        <MessageCircle className="size-4" />
                        {article.comments}
                      </span>

                      <span className="ml-auto flex items-center gap-1">
                        <Clock3 className="size-3.5" />
                        {article.readTime}
                      </span>
                    </div>
                  </article>
                ))
              ) : (
                <div className="rounded-xl border border-dashed py-16 text-center">
                  <Search className="mx-auto mb-3 size-8 text-muted-foreground" />
                  <h3 className="font-semibold">No articles found</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Try another search or choose a different category.
                  </p>
                  <button
                    onClick={() => {
                      setSearchQuery("");
                      setActiveCategory("All");
                    }}
                    className="mt-4 text-sm font-medium text-primary hover:underline"
                  >
                    Clear filters
                  </button>
                </div>
              )}
            </div> */}

            {/* <button className="mt-7 flex w-full items-center justify-center gap-2 rounded-lg border py-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
              Load more articles
              <ArrowRight className="size-4" />
            </button> */}
          </section>

          {/* Sidebar */}
          <aside className="hidden space-y-6 lg:block">
            {/* Trending */}
            {/* <div className="rounded-xl border bg-card p-5">
              <div className="mb-5 flex items-center gap-2">
                <TrendingUp className="size-4 text-primary" />
                <h3 className="font-semibold">Trending topics</h3>
              </div>

              <div className="space-y-5">
                {trendingTopics.map((topic) => (
                  <button
                    key={topic.name}
                    onClick={() => setSearchQuery(topic.name)}
                    className="group block w-full text-left"
                  >
                    <p className="text-sm font-medium transition-colors group-hover:text-primary">
                      #{topic.name.replaceAll(" ", "")}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {topic.articles} articles
                    </p>
                  </button>
                ))}
              </div>
            </div> */}

            {/* Join community */}
            {/* <div className="rounded-xl border bg-card p-5">
              <div className="mb-3 flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Flame className="size-5" />
              </div>

              <h3 className="font-semibold">Ideas are better shared.</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Join the community to follow writers, save stories and share
                your own perspective.
              </p>

              <Link
                to="/register"
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                Join Thought Space
                <ArrowRight className="size-4" />
              </Link>
            </div> */}

            {/* Footer */}
            {/* <footer className="flex flex-wrap gap-x-4 gap-y-2 px-1 text-xs text-muted-foreground">
              <Link to="/terms" className="hover:text-foreground">
                Terms
              </Link>
              <Link to="/privacy" className="hover:text-foreground">
                Privacy
              </Link>
              <span>© 2026 Thought Space</span>
            </footer> */}
          </aside>
        </div>
      </div>
    </main>
  );
};

// const CompassIcon = () => <Flame className="size-4" />;

export default ExplorePage;
