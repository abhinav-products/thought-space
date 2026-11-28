// import {
//   ArrowRight,
//   Clock3,
//   FileText,
//   FolderOpen,
//   Plus,
//   Sparkles,
//   Star,
//   MoreHorizontal,
//   PenLine,
// } from "lucide-react";
// import { useNavigate } from "react-router";
// import { Button } from "@/shared/components/ui/button";

// const recentDocuments = [
//   {
//     id: 1,
//     title: "Getting started with React",
//     description: "My notes and thoughts about learning React...",
//     updatedAt: "Edited 2 hours ago",
//     status: "Published",
//   },
//   {
//     id: 2,
//     title: "Ideas for my next project",
//     description: "A collection of ideas worth exploring...",
//     updatedAt: "Edited yesterday",
//     status: "Draft",
//   },
//   {
//     id: 3,
//     title: "Understanding system design",
//     description: "Breaking down complex system design concepts...",
//     updatedAt: "Edited 3 days ago",
//     status: "Draft",
//   },
// ];

const HomePage = () => {
  // const navigate = useNavigate();

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="flex min-h-screen">
        {/* Main content */}
        <section className="min-w-0 flex-1">
          {/* Dashboard */}
          <div className="mx-auto max-w-6xl space-y-10 px-4 py-8 sm:px-8 sm:py-12">
            {/* Welcome */}
            {/* <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Sparkles className="size-4" />
                  Your personal workspace
                </div>

                <h1 className="font-sora text-2xl font-bold tracking-tight sm:text-3xl">
                  Welcome back.
                </h1>

                <p className="text-sm text-muted-foreground sm:text-base">
                  Pick up where you left off or start something new.
                </p>
              </div>

              <Button
                className="hidden gap-2 sm:flex"
                onClick={() => navigate("/editor/new")}
              >
                <Plus className="size-4" />
                Create document
              </Button>
            </section> */}

            {/* Quick start */}
            {/* <section className="grid gap-4 sm:grid-cols-2">
              <button
                onClick={() => navigate("/editor/new")}
                className="group flex items-center justify-between rounded-xl border border-border bg-card p-5 text-left transition-colors hover:border-primary/40 hover:bg-accent/40"
              >
                <div className="flex items-center gap-4">
                  <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <PenLine className="size-5" />
                  </div>

                  <div className="space-y-1">
                    <h2 className="font-sora text-sm font-semibold">
                      Start writing
                    </h2>
                    <p className="text-xs text-muted-foreground">
                      Create a new document from scratch.
                    </p>
                  </div>
                </div>

                <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-1" />
              </button>

              <button
                onClick={() => navigate("/documents")}
                className="group flex items-center justify-between rounded-xl border border-border bg-card p-5 text-left transition-colors hover:border-primary/40 hover:bg-accent/40"
              >
                <div className="flex items-center gap-4">
                  <div className="flex size-11 items-center justify-center rounded-xl bg-muted text-muted-foreground">
                    <FolderOpen className="size-5" />
                  </div>

                  <div className="space-y-1">
                    <h2 className="font-sora text-sm font-semibold">
                      Browse documents
                    </h2>
                    <p className="text-xs text-muted-foreground">
                      Find and organize your existing work.
                    </p>
                  </div>
                </div>

                <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-1" />
              </button>
            </section> */}

            {/* Recent documents */}
            {/* <section className="space-y-5">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <h2 className="font-sora text-lg font-semibold">
                    Recent documents
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    Your recently edited work.
                  </p>
                </div>

                <Button
                  variant="ghost"
                  size="sm"
                  className="gap-2 text-muted-foreground"
                  onClick={() => navigate("/documents")}
                >
                  View all
                  <ArrowRight className="size-4" />
                </Button>
              </div>

              <div className="divide-y divide-border rounded-xl border border-border">
                {recentDocuments.map((document) => (
                  <div
                    key={document.id}
                    className="group flex items-center justify-between gap-3 p-4 transition-colors hover:bg-accent/30 sm:p-5"
                  >
                    <button
                      onClick={() => navigate(`/documents/${document.id}`)}
                      className="flex min-w-0 flex-1 items-center gap-3 text-left"
                    >
                      <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                        <FileText className="size-5" />
                      </div>

                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="truncate text-sm font-medium">
                            {document.title}
                          </h3>

                          <span
                            className={`rounded-md px-2 py-0.5 text-[10px] font-medium ${
                              document.status === "Published"
                                ? "bg-emerald-500/10 text-emerald-600"
                                : "bg-muted text-muted-foreground"
                            }`}
                          >
                            {document.status}
                          </span>
                        </div>

                        <p className="truncate text-xs text-muted-foreground">
                          {document.description}
                        </p>

                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Clock3 className="size-3" />
                          {document.updatedAt}
                        </div>
                      </div>
                    </button>

                    <Button
                      variant="ghost"
                      size="icon"
                      className="shrink-0 text-muted-foreground opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
                      aria-label={`More options for ${document.title}`}
                    >
                      <MoreHorizontal className="size-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </section> */}

            {/* Empty future section / inspiration */}
            {/* <section className="rounded-xl border border-dashed border-border p-6 text-center sm:p-8">
              <div className="mx-auto mb-3 flex size-10 items-center justify-center rounded-full bg-muted">
                <Star className="size-5 text-muted-foreground" />
              </div>

              <h2 className="font-sora text-sm font-semibold">
                Make space for your ideas.
              </h2>

              <p className="mx-auto mt-1 max-w-sm text-sm text-muted-foreground">
                Every great idea starts somewhere. Create your first document
                and give your thoughts a place to grow.
              </p>

              <Button
                variant="outline"
                size="sm"
                className="mt-4 gap-2"
                onClick={() => navigate("/editor/new")}
              >
                <Plus className="size-4" />
                Create a document
              </Button>
            </section> */}
          </div>
        </section>
      </div>
    </main>
  );
};

export default HomePage;
