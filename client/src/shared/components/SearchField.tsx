import { Search } from "lucide-react";

const SearchField = () => {
  return (
    <div className="relative hidden w-full max-w-sm sm:block">
      <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
      <input
        type="search"
        placeholder="Search your thoughts..."
        className="h-9 w-full rounded-lg border border-border bg-muted/30 pr-4 pl-9 text-sm transition-colors outline-none placeholder:text-muted-foreground focus:border-ring"
      />
    </div>
  );
};

export default SearchField;
