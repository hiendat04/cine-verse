import { Link } from "react-router-dom";
import CircularProgressBar from "../CircularProgressBar";

const MovieCard = ({
  title,
  release_date,
  poster_path,
  percent,
  mediaType,
  id,
}) => {
  console.log(mediaType);
  return (
    <Link to={`/movie/${id}`}>
      <div className="relative rounded-lg border border-slate-800">
        {mediaType == "tv" && (
          <p className="absolute top-1 right-1 rounded bg-black p-1 text-sm font-bold text-white shadow-md">
            {" "}
            TV Show
          </p>
        )}
        <img
          className="rounded-lg"
          src={`https://image.tmdb.org/t/p/w500${poster_path}`}
        />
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
