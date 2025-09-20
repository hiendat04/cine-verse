import { faPlay } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import CircularProgressBar from "../components/CircularProgressBar";

const MovieDetail = () => {
  return (
    <div className="relative text-white overflow-hidden">
      <img
        className="absolute inset-0 brightness-[.2]"
        src="https://image.tmdb.org/t/p/original/1RgPyOhN4DRs225BGTlHJqCudII.jpg"
      />
      <div className="relative mx-auto flex max-w-screen-xl gap-6 px-6 py-10 lg:gap-8">
        <div className="flex-1">
          <img src="https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg" />
        </div>
        <div className="flex-[2] text-[1.2vw]">
          <p className="mb-2 text-[2vw] font-bold">Test</p>
          <div className="flex items-center gap-4">
            <span className="text-gray border border-gray-400 p-1">G</span>
            <p>2025-09-20</p>
            <p>Fantasy, Adventure</p>
          </div>

          <div className="mt-4 flex items-center gap-4">
            <div className="flex items-center gap-2">
              <CircularProgressBar percent={90} size={3.5} strokeWidth={0.3} />{" "}
              Rating
            </div>
            <button>
              <FontAwesomeIcon icon={faPlay} className="mr-1" />
              Trailer
            </button>
          </div>
          <div className="mt-4">
            <p className="mb-2 text-[1.3vw] font-bold"> Overview</p>
            <p>
              Lorem, ipsum dolor sit amet consectetur adipisicing elit.
              Praesentium iusto omnis mollitia minima enim corporis maxime a
              quisquam, facere quasi tempora molestiae amet, deserunt voluptate
              quis doloribus dolorem harum laborum.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <div>
                <p className="font-bold">Director</p>
                <p>Christopher Nolan</p>
              </div>
              <div>
                <p className="font-bold">Writer</p>
                <p>Dan Frey, Chris Brown</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default MovieDetail;
