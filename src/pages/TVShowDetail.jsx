import { useParams } from "react-router-dom";
import Loading from "@components/Loading";
import Banner from "@components/MediaDetail/Banner";
import ActorList from "@components/MediaDetail/ActorList";
import RelatedMediaList from "@/components/MediaDetail/RelatedMediaList";
import MovieInfo from "@components/MediaDetail/MovieInformation";
import useFetch from "@hooks/useFetch";
import MovieInformation from "@components/MediaDetail/MovieInformation";

const TVShowDetail = () => {
  const { id } = useParams();

  const { data: tvInfo, isLoading } = useFetch({
    url: `/tv/${id}?append_to_response=release_dates,credits`,
  });

  const { data: recommendationResponse, isLoading: isRelatedMediaListLoading } =
    useFetch({
      url: `/tv/${id}/recommendations`,
    });

  const relatedMovies = recommendationResponse.results || [];

  if (isLoading) {
    return <Loading />;
  }

  console.log({ tvInfo });

  return (
    <div>
      <Banner
        title={tvInfo.name}
        backdrop_path={tvInfo.backdrop_path}
        poster_path={tvInfo.poster_path}
        // certification={certification}
        // crews={crews}
        release_date={tvInfo.release_date}
        genres={tvInfo.genres}
        vote_average={tvInfo.vote_average}
        overview={tvInfo.overview}
      />
      <div className="bg-black text-[1.2vw] text-white">
        <div className="sm:g-8 mx-auto flex max-w-screen-xl gap-6 px-6 py-10">
          <div className="flex-[2]">
            <ActorList actors={tvInfo?.credits?.cast || []} />
            <RelatedMediaList
              mediaList={relatedMovies}
              isLoading={isRelatedMediaListLoading}
            />
          </div>
          <div className="flex-1">
            <MovieInformation tvInfo={tvInfo} />
          </div>
        </div>
      </div>
    </div>
  );
};
export default TVShowDetail;
