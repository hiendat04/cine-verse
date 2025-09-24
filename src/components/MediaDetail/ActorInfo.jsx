import ImageComponent from "@components/Image";

const ActorInfo = ({ name, character, profile_path }) => {
  return (
    <div className="m-2 rounded-lg border border-slate-300 bg-black shadow-sm">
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
      {/* <img
        className="rounded-lg"
        src={
          profile_path
            ? `https://media.themoviedb.org/t/p/w276_and_h350_face${profile_path}`
            : "/ActorNoImage.svg"
        }
        width={276}
        height={350}
      /> */}
      <div className="p-3">
        <p className="font-bold">{name}</p>
        <p>{character}</p>
      </div>
    </div>
  );
};
export default ActorInfo;
