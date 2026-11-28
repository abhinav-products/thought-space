import MainLayout from "@/shared/components/layouts/main-layout";
// import HomePage from "../../features/home/ui/page/Home.page";
import FeedPage from "@/features/feed/ui/page/Feed.page";

const useProtectedRoutes = () => {
  const protectedRoutes = [
    {
      path: "",
      element: <MainLayout />,
      children: [
        {
          path: "feed",
          element: <FeedPage />,
        },
        // {
        //   path: "home",
        //   element: <HomePage />,
        // },
        {
          path: "test",
          element: "test",
        },
      ],
    },
  ];
  return { protectedRoutes };
};

export default useProtectedRoutes;
