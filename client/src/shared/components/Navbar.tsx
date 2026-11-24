import LoginBtn from "@/shared/components/btns/login-btn";
import Logo from "@/shared/components/Logo";
import SearchField from "@/shared/components/SearchField";
import { Button } from "@/shared/components/ui/button";
import { cn } from "cn";
import { Plus } from "lucide-react";
import { Link, useNavigate } from "react-router";
import { ModeToggle } from "./ui/mode-toggle";

const Navbar = ({ className }: { className?: string }) => {
  const navigate = useNavigate();

  const isAuthenticated = false;

  return (
    <header
      className={cn(
        "sticky top-0 z-10 flex h-14 w-full items-center justify-between bg-white dark:bg-black",
        className,
      )}
    >
      <div className="flex w-full items-center gap-8">
        <Logo />
        {!isAuthenticated && (
          <nav className="flex items-center gap-2">
            {/* <Link
              to={"/explore"}
              className="underline-offset-2 hover:underline"
            >
              Explore
            </Link> */}
          </nav>
        )}
        {/* {isAuthenticated && <SearchField />} */}
      </div>

      <div className="flex items-center gap-4">
        <ModeToggle />
        {isAuthenticated ? (
          <div className="flex items-center gap-3">
            <Button
              size="sm"
              className="gap-2 sm:hidden"
              onClick={() => navigate("/editor/new")}
            >
              <Plus className="size-4" />
              New
            </Button>

            <div className="flex size-9 items-center justify-center rounded-full border border-border bg-muted text-sm font-semibold">
              A
            </div>
          </div>
        ) : (
          <LoginBtn />
        )}
      </div>
    </header>
  );
};

export default Navbar;
