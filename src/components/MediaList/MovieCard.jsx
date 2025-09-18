import CircularProgressBar from "./CircularProgressBar";

const MovieCard = () => {
  return (
    <div className="rounded-lg border border-slate-800">
      <img
        className="rounded-lg"
        src="https://image.tmdb.org/t/p/w500/Q2OajDi2kcO6yErb1IAyVDTKMs.jpg"
      />
      <div className="relative -top-[1.5vw] px-4">
        <CircularProgressBar />
        <p className="mt-2 font-bold">Kingdom of the Planet</p>
        <p className="text-slate-300">2024-05-08</p>
      </div>
    </div>
  );
};
export default MovieCard;
