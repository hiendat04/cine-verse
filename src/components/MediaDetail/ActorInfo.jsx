import ImageComponent from "@components/Image";
import { Link } from "react-router-dom";

const ActorInfo = ({ id, name, character, profile_path, episode_count }) => {
  return (
    <Link
      to={`/people/${id}`}
      className="m-2 rounded-lg border border-slate-300 bg-black shadow-sm"
    >
      <ImageComponent
        className="rounded-lg"
        src={
          profile_path
            ? `https://media.themoviedb.org/t/p/w276_and_h350_face${profile_path}`
            : "/ActorNoImage.svg"
        }
        width={276}
        height={350}
      />
      <div className="p-3">
        <p className="font-bold">{name}</p>
        <p>{character}</p>
        {episode_count && (
          <p>
            {episode_count} {episode_count <= 1 ? "Episode" : "Episodes"}
          </p>
        )}
      </div>
    </Link>
  );
};
export default ActorInfo;
