import { createBrowserRouter, RouterProvider } from "react-router";
import usePublicRoutes from "./PublicRoutes";
import useProtectedRoutes from "./ProtectedRoutes";

const AppRoutes = () => {
  const { publicRoutes } = usePublicRoutes();
  const { protectedRoutes } = useProtectedRoutes();

  const router = createBrowserRouter([
    {
      path: "/",
      children: [...publicRoutes, ...protectedRoutes],
    },
  ]);
  return <RouterProvider router={router}></RouterProvider>;
};

export default AppRoutes;
