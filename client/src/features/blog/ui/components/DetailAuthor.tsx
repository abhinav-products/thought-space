import { Bookmark, Ellipsis, Share2 } from "lucide-react";

const DetailAuthor = () => {
  return (
    <>
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-y border-gray-200 py-5 dark:border-gray-800">
        <div className="flex items-center gap-3">
          <img
            src="https://i.pravatar.cc/100?img=12"
            alt="Author"
            className="h-11 w-11 rounded-full object-cover"
          />

          <div>
            <p className="text-sm font-semibold">Abhinav Kumar</p>
            <p className="mt-1 text-xs text-gray-500">
              Nov 24, 2025 · 8 min read
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button className="rounded-full border border-gray-200 p-2.5 transition hover:bg-gray-100 dark:border-gray-800 dark:hover:bg-gray-900">
            <Bookmark size={18} />
          </button>

          <button className="rounded-full border border-gray-200 p-2.5 transition hover:bg-gray-100 dark:border-gray-800 dark:hover:bg-gray-900">
            <Share2 size={18} />
          </button>

          <button className="rounded-full border border-gray-200 p-2.5 transition hover:bg-gray-100 dark:border-gray-800 dark:hover:bg-gray-900">
            <Ellipsis size={18} />
          </button>
        </div>
      </div>
    </>
  );
};

export default DetailAuthor;
