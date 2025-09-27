import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="flex h-14 items-center justify-between bg-black px-8 text-white lg:h-20">
      <div className="flex items-center gap-4 lg:gap-8">
        <Link to="/">
          <img src="/netflix.png" className="w-16 sm:w-28" />
        </Link>
        <Link to="/search?mediaType=movie" className="lg:text-xl">
          Movie
        </Link>
        <Link to="/search?mediaType=tv" className="lg:text-xl">
          TV Series
        </Link>
      </div>
      <div>
        <Link to="/search">
          <FontAwesomeIcon
            icon={faMagnifyingGlass}
            className="cursor-pointer"
          />
        </Link>
      </div>
    </header>
  );
};
export default Header;
