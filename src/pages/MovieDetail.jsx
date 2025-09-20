import { faPlay } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const MovieDetail = () => {
  return (
    <div className="relative text-white">
      <img
        className="absolute inset-0 brightness-[.2]"
        src="https://image.tmdb.org/t/p/original/1RgPyOhN4DRs225BGTlHJqCudII.jpg"
      />
      <div className="flex relative max-w-screen-xl mx-auto p-6">
        <div className="flex-1">
          <img src="https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg" />
        </div>
        <div className="flex-[2]">
          <p>Test</p>
          <div>
            <span>G</span>
            <p>2025-09-20</p>
            <p>Fantasy, Adventure</p>
            <div>
              <div>73 Rating</div>
              <button>
                <FontAwesomeIcon icon={faPlay} />
                Trailer
              </button>
            </div>
            <div>
              <p>Overview</p>
              <p>
                Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                Praesentium iusto omnis mollitia minima enim corporis maxime a
                quisquam, facere quasi tempora molestiae amet, deserunt
                voluptate quis doloribus dolorem harum laborum.
              </p>
            </div>
            <div>
              <div>
                <p>Director</p>
                <p>Christopher Nolan</p>
              </div>
              <div>
                <p>Writer</p>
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
