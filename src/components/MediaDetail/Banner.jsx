import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import CircularProgressBar from "../CircularProgressBar";
import { faPlay } from "@fortawesome/free-solid-svg-icons";
import { groupBy } from "lodash";
import ImageComponent from "@components/Image";
import { useModalContext } from "@context/ModalProvider";

const Banner = ({
  title,
  backdrop_path,
  poster_path,
  certification,
  crews,
  release_date,
  genres,
  vote_average,
  overview,
  trailerVideoKey,
}) => {
  const { setIsShowing, setContent } = useModalContext();

  if (!title) {
    return null;
  }

  const groupedCrews = groupBy(crews, "job");
  return (
    <div className="relative overflow-hidden bg-black text-white shadow-sm shadow-slate-500">
      <ImageComponent
        className="absolute inset-0 aspect-video w-full brightness-[.2]"
        src={`https://image.tmdb.org/t/p/original${backdrop_path}`}
        width={900}
        height={500}
      />
      <div className="relative mx-auto flex max-w-screen-xl gap-6 px-6 py-10 lg:gap-8">
        <div className="flex-1">
          <ImageComponent
            src={`https://image.tmdb.org/t/p/w600_and_h900_bestv2${poster_path}`}
            width={600}
            height={900}
          />
        </div>
        <div className="flex-[2] text-[1.2vw]">
          <p className="mb-2 text-[2vw] font-bold">{title}</p>
          <div className="flex items-center gap-4">
            <span className="text-gray border border-gray-400 p-1">
              {certification}
            </span>
            <p>{release_date}</p>
            <p>{(genres || []).map((genre) => genre.name).join(", ")}</p>
          </div>

          <div className="mt-4 flex items-center gap-4">
            <div className="flex items-center gap-2">
              <CircularProgressBar
                percent={Math.round(vote_average * 10)}
                size={3.5}
                strokeWidth={0.3}
              />{" "}
              Rating
            </div>
            <button
              onClick={() => {
                setIsShowing(true);
                setContent(
                  <iframe
                    title="trailer"
                    src={`https://www.youtube.com/embed/${trailerVideoKey}`}
                    className="aspect-video w-[50vw]"
                  />,
                );
              }}
            >
              <FontAwesomeIcon icon={faPlay} className="mr-1 cursor-pointer" />
              Trailer
            </button>
          </div>
          <div className="mt-4">
            <p className="mb-2 text-[1.3vw] font-bold">Overview</p>
            <p>{overview}</p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {Object.keys(groupedCrews).map((job) => (
                <div key={job}>
                  <p className="font-bold">{job}</p>
                  <p>{groupedCrews[job].map((crew) => crew.name).join(", ")}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Banner;
