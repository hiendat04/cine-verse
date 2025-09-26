import CircularProgressBar from "@components/CircularProgressBar";
import ImageComponent from "@components/Image";
import {
  faChevronCircleDown,
  faChevronCircleUp,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";

const SeasonList = ({ seasons = [] }) => {
  const [isShowMore, setIsShowMore] = useState(true);
  const [isShowMoreOverview, setIsShowMoreOverview] = useState(true);

  const currentSeasons = isShowMore ? seasons.slice(0, 3) : seasons;

  console.log({ seasons });

  return (
    <div className="mt-8 text-[1.3vw]">
      <p className="mb-4 text-[1.4vw] font-bold">Seasons</p>
      <div className="space-y-5">
        {currentSeasons.map((season) => (
          <div
            key={season.id}
            className="flex gap-4 rounded-lg border border-slate-200 p-3 shadow-md"
          >
            <ImageComponent
              className="w-1/4 rounded-lg"
              src={
                season.poster_path &&
                `https://image.tmdb.org/t/p/w300${season.poster_path}`
              }
              width={130}
              height={195}
            />

            <div className="space-y-1">
              <p className="text-[1.4vw] font-bold">{season.name}</p>
              <div className="flex items-center gap-2">
                <p className="font-bold">Rating</p>
                <CircularProgressBar
                  percent={Math.round(season.vote_average * 10)}
                  size={2.5}
                  strokeWidth={0.2}
                />
              </div>
              <p>
                <span className="font-bold">Release Date</span>:{" "}
                {season.air_date}
              </p>
              <p>{season.episode_count} Episodes</p>
              <p>
                {season.overview.split(" ").length > 30 && isShowMoreOverview
                  ? season.overview.split(" ").slice(0, 30).join(" ")
                  : season.overview}
                {season.overview.split(" ").length > 30 && (
                  <FontAwesomeIcon
                    onClick={() => {
                      setIsShowMoreOverview(!isShowMoreOverview);
                    }}
                    icon={
                      isShowMoreOverview
                        ? faChevronCircleDown
                        : faChevronCircleUp
                    }
                    className="ml-2 cursor-pointer"
                  />
                )}
                {/* {season.overview.split(" ").length > 30 && (
                  <span
                    className="ml-2 cursor-pointer text-[12px]"
                    onClick={() => {
                      setIsShowMoreOverview(!isShowMoreOverview);
                    }}
                  >
                    {isShowMoreOverview ? "Show More" : "Show Less"}
                  </span>
                )} */}
              </p>
            </div>
          </div>
        ))}
      </div>
      <p
        className="mt-3 cursor-pointer font-bold"
        onClick={() => {
          setIsShowMore(!isShowMore);
        }}
      >
        {isShowMore ? "Show More" : "Show Less"}
      </p>
    </div>
  );
};
export default SeasonList;
