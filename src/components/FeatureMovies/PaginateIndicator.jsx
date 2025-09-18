import { useEffect } from "react";

const PaginateIndicator = ({ movies, activeMovieId, setActiveMovieId }) => {
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setActiveMovieId(movies[index]?.id);
      index = (index + 1) % movies.length;
    }, 5000);

    return () => {
      clearInterval(interval);
    };
  }, [movies, setActiveMovieId]);

  return (
    <div className="absolute right-8 bottom-[10%]">
      <ul className="flex gap-1">
        {movies.map((movie) => (
          <li
            key={movie.id}
            className={`h-1 w-6 cursor-pointer ${activeMovieId == movie.id ? "bg-slate-100" : "bg-slate-600"}`}
            onClick={() => {
              setActiveMovieId(movie.id);
            }}
          ></li>
        ))}
      </ul>
    </div>
  );
};
export default PaginateIndicator;
