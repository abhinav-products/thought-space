import MarketingPage from "../../features/marketing/ui/page/Marketing.page";
import LoginPage from "../../features/auth/ui/pages/Login.page";
import RegisterPage from "../../features/auth/ui/pages/Register.page";
import TermsOfService from "@/features/marketing/ui/page/TermsOfService.page";
import PrivacyPolicy from "@/features/marketing/ui/page/PrivacyPolicy.page";
// import ExplorePage from "@/features/explore/ui/page/Explore.page";
import PublicLayout from "@/shared/components/layouts/public-layout";
import NotfoundPage from "@/features/marketing/ui/page/Notfound.page";
import BlogDetail from "@/features/blog/ui/pages/BlogDetail.page";

const usePublicRoutes = () => {
  const publicRoutes = [
    {
      path: "/",
      element: <PublicLayout />,
      children: [
        {
          index: true,
          element: <MarketingPage />,
        },
        {
          path: "/blog/:id",
          element: <BlogDetail />,
        },
        // {
        //   path: "/explore",
        //   element: <ExplorePage />,
        // },
      ],
    },
    {
      path: "/login",
      element: <LoginPage />,
    },
    {
      path: "/register",
      element: <RegisterPage />,
    },
    {
      path: "/term",
      element: <TermsOfService />,
    },
    {
      path: "/privacy",
      element: <PrivacyPolicy />,
    },
    {
      path: "*",
      element: <NotfoundPage />,
    },
  ];
  return { publicRoutes };
};

export default usePublicRoutes;
