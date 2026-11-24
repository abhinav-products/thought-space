import { Bookmark, Clock, Eye, Heart, MessageCircle } from "lucide-react";

const DetailFooter = () => {
  return (
    <>
      <div className="mt-12 flex flex-wrap items-center justify-between gap-5 border-y border-gray-200 py-5 dark:border-gray-800">
        <div className="flex items-center gap-5">
          <button className="flex items-center gap-2 text-sm text-gray-500 transition hover:text-red-500">
            <Heart size={18} />
            <span>124 Likes</span>
          </button>

          <button className="flex items-center gap-2 text-sm text-gray-500 transition hover:text-black dark:hover:text-white">
            <MessageCircle size={18} />
            <span>18 Comments</span>
          </button>

          <button className="flex items-center gap-2 text-sm text-gray-500 transition hover:text-black dark:hover:text-white">
            <Bookmark size={18} />
            <span>Save</span>
          </button>
        </div>

        {/* Right: Article Stats */}
        <div className="flex items-center gap-5 text-sm text-gray-500">
          <span className="flex items-center gap-2">
            <Clock size={16} />8 min read
          </span>

          <span className="flex items-center gap-2">
            <Eye size={16} />
            2.4k views
          </span>
        </div>
      </div>
    </>
  );
};

export default DetailFooter;
