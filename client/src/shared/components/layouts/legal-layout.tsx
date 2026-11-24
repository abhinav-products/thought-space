
import GoBackBtn from "@/shared/components/btns/go-back-btn";

interface LegalSection {
  title: string;
  content: string;
}

interface LegalPageLayoutProps {
  title: string;
  description: string;
  lastUpdated: string;
  sections: LegalSection[];
}

const LegalPageLayout = ({
  title,
  description,
  lastUpdated,
  sections,
}: LegalPageLayoutProps) => {
  return (
    <main className="min-h-screen bg-background px-4 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto w-full max-w-3xl">
        <GoBackBtn className="mb-10" />

        <header className="mb-10 space-y-4">
          <p className="font-inter text-xs font-medium tracking-[0.2em] text-muted-foreground uppercase">
            Thought Space / Legal
          </p>

          <h1 className="font-sora text-3xl font-bold tracking-tight sm:text-4xl">
            {title}
          </h1>

          <p className="font-inter text-sm leading-7 text-muted-foreground sm:text-base">
            {description}
          </p>

          <p className="font-inter text-xs text-muted-foreground">
            Last updated: {lastUpdated}
          </p>
        </header>

        <div className="mb-8 border-t border-border" />

        <article className="space-y-10">
          {sections.map((section, index) => (
            <section key={section.title} className="space-y-3">
              <h2 className="font-sora text-lg font-semibold tracking-tight sm:text-xl">
                <span className="mr-3 text-muted-foreground">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {section.title}
              </h2>

              <p className="font-inter text-sm leading-7 text-muted-foreground sm:text-base">
                {section.content}
              </p>
            </section>
          ))}
        </article>

        <footer className="mt-16 border-t border-border pt-6">
          <p className="font-inter text-xs text-muted-foreground">
            © {new Date().getFullYear()} Thought Space. All rights reserved.
          </p>
        </footer>
      </div>
    </main>
  );
};

export default LegalPageLayout;
