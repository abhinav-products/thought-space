import Navbar from "@/shared/components/Navbar";
import { Outlet } from "react-router";

const PublicLayout = () => {
  return (
    <div className="px-20">
      <Navbar />
      <Outlet />
    </div>
  );
};

export default PublicLayout;
