import { Link } from "react-router-dom";
import CircularProgressBar from "./CircularProgressBar";
import Image from "./Image";

const MovieCard = ({
  title,
  release_date,
  poster_path,
  percent,
  mediaType,
  id,
}) => {
  return (
    <Link to={`/movie/${id}`} className="rounded-lg border border-slate-800">
      <div className="relative">
        {mediaType == "tv" && (
          <p className="absolute top-1 right-1 rounded bg-black p-1 text-sm font-bold text-white shadow-md">
            {" "}
            TV Show
          </p>
        )}
        <Image
          className="w-full rounded-lg"
          src={`https://image.tmdb.org/t/p/w500${poster_path}`}
          width={210}
          height={300}
        />
        {/* <img
          className="rounded-lg w-full"
          src={`https://image.tmdb.org/t/p/w500${poster_path}`}
          width={210}
          height={300}
        /> */}
        <div className="relative -top-[1.5vw] px-4">
          <CircularProgressBar
            percent={percent}
            strokeColor={
              percent >= 70 ? "green" : percent >= 50 ? "orange" : "yellow"
            }
          />
          <p className="mt-2 font-bold">{title}</p>
          <p className="text-slate-300">{release_date}</p>
        </div>
      </div>
    </Link>
  );
};
export default MovieCard;
