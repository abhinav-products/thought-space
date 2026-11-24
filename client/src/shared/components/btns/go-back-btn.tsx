import { Button } from "@/shared/components/ui/button";
import { cn } from "cn";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router";

interface GoBackBtnProps {
  className?: string;
}

const GoBackBtn = ({ className = "" }: GoBackBtnProps) => {
  const navigate = useNavigate();
  return (
    <Button
      variant={'ghost'}
      onClick={() => navigate(-1)}
      className={cn("flex items-center gap-2", className)}
    >
      <ArrowLeft className="size-4" />
      <span>Go back</span>
    </Button>
  );
};

export default GoBackBtn;
