import PaginateIndicator from "./PaginateIndicator";
import Movie from "./Movie";

const FeatureMovies = () => {
  // We should build code markup first to build the layout first, then we better call API to load real data
  // By this way, code will be cleaner and organized
  return (
    <div className="relative text-white">
      <Movie />
      <PaginateIndicator />
    </div>
  );
};
export default FeatureMovies;
