const ActorInfo = ({ id, name, character, profile_path }) => {
  return (
    <div className="rounded-lg border border-slate-300 bg-black shadow-sm m-2">
      <img
        className="rounded-lg"
        src={profile_path ? `https://media.themoviedb.org/t/p/w276_and_h350_face${profile_path}` : '/ActorNoImage.svg'}
      />
      <div className="p-3">
        <p className="font-bold">{name}</p>
        <p>{character}</p>
        <p>18</p>
      </div>
    </div>
  );
};
export default ActorInfo;
