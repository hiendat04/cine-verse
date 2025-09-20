import CircularProgressBar from "../CircularProgressBar";

const MovieCard = ({
  title,
  release_date,
  poster_path,
  percent,
  mediaType,
}) => {
  console.log(mediaType);
  return (
    <div className="rounded-lg border border-slate-800 relative">
      {mediaType == "tv" && <p className="absolute right-1 top-1 bg-black text-white p-1 text-sm rounded shadow-md font-bold"> TV Show</p>}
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
  );
};
export default MovieCard;
