import { useForm } from "react-hook-form";

const SearchForm = () => {
  const { handleSubmit, control, register } = useForm();

  const onSubmit = (data) => {
    console.log({ data });
  };

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <label>Media Type</label>
        <br />
        <input type="radio" {...register("mediaType")} value="movie" />
        <label>Movie</label>
        <br />
        <input type="radio" {...register("mediaType")} value="tv" />
        <label>TV Show</label>
        <br />
        <input type="submit" />
      </form>
    </div>
  );
};
export default SearchForm;
