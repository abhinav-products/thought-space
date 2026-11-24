import GoBackBtn from "@/shared/components/btns/go-back-btn";
import DetailHeader from "../components/DetailHeader";
import DetailAuthor from "../components/DetailAuthor";
import DetailCoverImage from "../components/DetailCoverImage";
import DetailBody from "../components/DetailBody";
import DetailFooter from "../components/DetailFooter";

const BlogDetail = () => {
  return (
    <main className="min-h-screen bg-white text-gray-900 dark:bg-gray-950 dark:text-gray-100">
      <article className="mx-auto max-w-7xl px-5 py-8 lg:px-12">
        <div className="mx-auto w-2xl">
          {/* Article */}
          <div className="min-w-0">
            <GoBackBtn className="mb-4" />

            {/* Title */}
            <DetailHeader />

            {/* Author & metadata */}
            <DetailAuthor />

            {/* Cover Image */}
            <DetailCoverImage />

            {/* Content */}
            <DetailBody />

            {/* Bottom actions */}
            <DetailFooter />
          </div>
        </div>
      </article>
      {/* comment section */}
      {/* more blogs from this user (blog card list) */}
    </main>
  );
};

export default BlogDetail;
