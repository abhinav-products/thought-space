import FeedList from "@/features/feed/ui/components/FeedList";
import FeedSidebar from "@/features/feed/ui/components/FeedSidebar";

const FeedPage = () => {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto grid w-full grid-cols-1 gap-10 px-20 py-10 lg:grid-cols-[minmax(0,1fr)_300px]">
        <FeedList />
        <FeedSidebar />
      </div>
    </main>
  );
};

export default FeedPage;
