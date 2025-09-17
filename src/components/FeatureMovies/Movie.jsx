import { faPlay } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const Movie = () => {
  return (
    <div>
      <img
        src="https://image7.zibster.com/8912/6_20240509222204_19270041_large.jpg "
        className="aspect-video brightness-50"
      />
      <div className="absolute bottom-[10%] left-8 w-1/2 sm:w-1/3">
        <p className="mb-2 font-bold sm:text-[2vw]">Inside Out 2</p>
        <div>
          <p className="mb-1 inline-block border border-gray-400 p-1 text-gray-400">
            PG 13
          </p>
          <p className="text-[1.2vw]">2024-06-11</p>
        </div>
        <div>
          <div className="mt-4 hidden text-[1.2vw] sm:block">
            <p className="mb-2 font-bold">Overview</p>
            <p>
              Lorem ipsum, dolor sit amet consectetur adipisicing elit. At,
              commodi nihil. Eveniet placeat est laborum repellendus explicabo,
              porro doloremque deserunt obcaecati sequi dolore dolores libero
              dicta expedita quidem tenetur iusto.
            </p>
          </div>
        </div>
        <div className="mt-4">
          <button className="mr-2 rounded-lg bg-white px-4 py-2 text-[10px] text-black lg:text-lg">
            <FontAwesomeIcon icon={faPlay} />
            Trailer
          </button>
          <button className="rounded-lg bg-slate-300/35 px-4 py-2 text-[10px] lg:text-lg">
            Details
          </button>
        </div>
      </div>
    </div>
  );
};
export default Movie;
