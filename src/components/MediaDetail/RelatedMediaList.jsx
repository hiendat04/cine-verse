import MovieCard from "@components/MovieCard";

const RelatedMediaList = ({ mediaList = [] }) => {
  return (
    <div className="mt-6">
      <p className="mb-4 text-[1.4vw] font-bold">More Like This</p>
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-4">
        {mediaList.map((media) => (
          <MovieCard
            key={media.id}
            title={media.title}
            release_date={media.release_date}
            poster_path={media.poster_path}
            percent={Math.round(media.vote_average * 10)}
            id={media.id}
          />
        ))}
      </div>
    </div>
  );
};
export default RelatedMediaList;
