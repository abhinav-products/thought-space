import { Link } from "react-router";

const Logo = () => {
  return (
    <Link to={"/"} className="active:scale-98 text-lg">
      <p className="tracking-tighter">
        <span className="underline">Thought</span>
        <span className="font-semibold font-sora">Space</span>
      </p>
    </Link>
  );
};

export default Logo;
