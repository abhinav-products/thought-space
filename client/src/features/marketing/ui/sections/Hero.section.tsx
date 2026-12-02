import { Button } from "@/shared/components/ui/button";

const HeroSection = () => {
  return (
    <div className="flex flex-col items-center justify-center gap-18 pt-24">
      <h1 className="w-2xl text-center font-sans text-8xl leading-22 font-normal tracking-tighter">
        Every great idea deserves a{" "}
        <span className="relative font-sora font-thin tracking-normal before:absolute before:bottom-4 before:left-0 before:h-[3px] before:w-full before:bg-current">
          space.
        </span>
      </h1>
      <div className="flex items-center gap-4">
        <Button size={"lg"} className={"rounded-xl px-4 py-6 text-lg"}>
          Write Your First Blog
        </Button>
        <Button
          variant={"ghost"}
          size={"lg"}
          className={"rounded-xl px-4 py-6 text-lg"}
        >
          Discover Stories
        </Button>
      </div>
    </div>
  );
};

export default HeroSection;
