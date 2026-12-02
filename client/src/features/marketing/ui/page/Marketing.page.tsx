// import { Link } from "react-router";
// import {
//   // ArrowRight,
//   // ArrowUpRight,
//   // BookOpen,
//   Bookmark,
//   Compass,
//   // Feather,
//   // Globe2,
//   PenLine,
//   // Sparkles,
//   Users,
// } from "lucide-react";
// import Logo from "@/shared/components/Logo";

import HeroSection from "../sections/Hero.section";

// const featuredArticles = [
//   {
//     category: "Technology",
//     title: "The future belongs to curious minds",
//     author: "Alex Morgan",
//     initials: "AM",
//     readTime: "6 min read",
//     date: "Nov 17, 2026",
//   },
//   {
//     category: "Personal Growth",
//     title: "Learning to embrace the process",
//     author: "Sarah Chen",
//     initials: "SC",
//     readTime: "5 min read",
//     date: "Nov 16, 2026",
//   },
//   {
//     category: "Design",
//     title: "Why simplicity is harder than complexity",
//     author: "Daniel Kim",
//     initials: "DK",
//     readTime: "8 min read",
//     date: "Nov 15, 2026",
//   },
// ];

// const features = [
//   {
//     icon: Compass,
//     title: "Discover new perspectives",
//     description:
//       "Explore articles, ideas and experiences from writers across different fields and communities.",
//   },
//   {
//     icon: PenLine,
//     title: "Share your thoughts",
//     description:
//       "Turn your ideas into stories and share your perspective with people who want to read them.",
//   },
//   {
//     icon: Bookmark,
//     title: "Save what matters",
//     description:
//       "Keep interesting articles close and build your own collection of ideas worth revisiting.",
//   },
//   {
//     icon: Users,
//     title: "Find your community",
//     description:
//       "Follow writers, discover shared interests and connect with people who think differently.",
//   },
// ];

const MarketingPage = () => {
  return (
    <main className="overflow-hidden bg-background text-foreground">
      <HeroSection />
      testing changes
      {/* Introduction */}
      {/* <section className="border-y bg-muted/20">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-16 md:grid-cols-2 md:items-center md:px-8 md:py-20">
          <div>
            <p className="mb-4 text-xs font-semibold tracking-widest text-primary uppercase">
              Why Thought Space?
            </p>
            <h2 className="max-w-lg text-3xl leading-tight font-bold tracking-tight md:text-4xl">
              Not just another place to publish.
            </h2>
          </div>

          <p className="max-w-xl text-sm leading-7 text-muted-foreground md:text-base">
            Thought Space brings readers and writers together. Whether you're
            here to discover something new or share something you've been
            thinking about, there's room for your perspective.
          </p>
        </div>
      </section> */}

      {/* Features */}
      {/* <section className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-28">
        <div className="mb-12 max-w-xl">
          <p className="mb-4 text-xs font-semibold tracking-widest text-primary uppercase">
            Make it yours
          </p>
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Everything you need to think, write and discover.
          </h2>
          <p className="mt-4 text-sm leading-7 text-muted-foreground">
            A simple space designed around the things that matter: ideas,
            stories and people.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="rounded-xl border bg-card p-6 transition-colors hover:border-muted-foreground/40 md:p-8"
              >
                <div className="mb-6 flex size-11 items-center justify-center rounded-lg bg-muted">
                  <Icon className="size-5 text-foreground" />
                </div>

                <span className="text-xs text-muted-foreground">
                  0{index + 1}
                </span>

                <h3 className="mt-2 text-lg font-semibold">{feature.title}</h3>

                <p className="mt-3 max-w-sm text-sm leading-7 text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </section> */}

      {/* Latest articles */}
      {/* <section className="border-y bg-muted/20">
        <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-28">
          <div className="mb-10 flex items-end justify-between gap-4">
            <div>
              <p className="mb-3 text-xs font-semibold tracking-widest text-primary uppercase">
                From the community
              </p>
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
                Stories worth your time.
              </h2>
            </div>

            <Link
              to="/explore"
              className="hidden items-center gap-2 text-sm font-medium transition-colors hover:text-primary sm:flex"
            >
              Explore all
              <ArrowUpRight className="size-4" />
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {featuredArticles.map((article) => (
              <article
                key={article.title}
                className="flex flex-col rounded-xl border bg-card p-6 transition-colors hover:border-muted-foreground/40"
              >
                <span className="mb-6 w-fit rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
                  {article.category}
                </span>

                <h3 className="text-xl leading-snug font-semibold tracking-tight">
                  {article.title}
                </h3>

                <div className="mt-auto pt-10">
                  <div className="flex items-center gap-3 border-t pt-4">
                    <div className="flex size-9 items-center justify-center rounded-full bg-muted text-xs font-semibold">
                      {article.initials}
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium">{article.author}</p>
                      <p className="text-xs text-muted-foreground">
                        {article.date} · {article.readTime}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <Link
            to="/explore"
            className="mt-7 flex items-center justify-center gap-2 rounded-lg border bg-background px-5 py-3 text-sm font-medium transition-colors hover:bg-muted sm:hidden"
          >
            Explore all articles
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </section> */}

      {/* Final CTA */}
      {/* <section className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <div className="rounded-2xl border bg-card px-6 py-16 text-center md:px-12 md:py-20">
          <div className="mx-auto mb-6 flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Globe2 className="size-6" />
          </div>

          <h2 className="mx-auto max-w-2xl text-3xl leading-tight font-bold tracking-tight md:text-5xl">
            Your next idea could start here.
          </h2>

          <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-muted-foreground md:text-base">
            Join a space where curiosity is encouraged, ideas are shared and
            every perspective has a place.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to="/register"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              Get started
              <ArrowRight className="size-4" />
            </Link>

            <Link
              to="/explore"
              className="inline-flex items-center justify-center gap-2 rounded-lg border px-6 py-3 text-sm font-medium transition-colors hover:bg-muted"
            >
              Explore first
            </Link>
          </div>
        </div>
      </section> */}

      {/* Footer */}
      {/* <footer className="border-t">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-8 md:flex-row md:items-center md:justify-between md:px-8">
          <Logo />

          <p className="text-xs text-muted-foreground">
            A space for thoughts, stories and ideas.
          </p>

          <div className="flex gap-5 text-xs text-muted-foreground">
            <Link to="/explore" className="hover:text-foreground">
              Explore
            </Link>
            <Link to="/terms" className="hover:text-foreground">
              Terms
            </Link>
            <Link to="/privacy" className="hover:text-foreground">
              Privacy
            </Link>
          </div>
        </div>
      </footer> */}
    </main>
  );
};

export default MarketingPage;
