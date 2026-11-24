import Navbar from "@/shared/components/Navbar";
import { Outlet } from "react-router";

const MainLayout = () => {
  return (
    <>
      <Navbar className="px-4 md:px-20" />
      <Outlet />
    </>
  );
};

export default MainLayout;
