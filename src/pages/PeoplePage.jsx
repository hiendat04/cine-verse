import ImageComponent from "@components/Image";
import RelatedMediaList from "@components/MediaDetail/RelatedMediaList";
import { useLoaderData } from "react-router-dom";

const PeoplePage = () => {
  const data = useLoaderData();

  return (
    <div className="container">
      <div className="flex gap-6">
        <div className="flex-1">
          <ImageComponent src="" width={600} height={900} className="mb-6" />
          <div>
            <p className="mb-6 text-lg font-bold">Personal Information</p>
            <div className="space-y-4">
              <div>
                <p className="font-bold">Known For</p>
                <p>Acting</p>
              </div>
              <div>
                <p className="font-bold">Gender</p>
                <p>Male</p>
              </div>
              <div>
                <p className="font-bold">Place of Birth</p>
                <p>Northampton, UK</p>
              </div>
              <div>
                <p className="font-bold">Known For</p>
                <p>Acting</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex-[2]">
          <p className="mb-6 text-2xl font-bold">Matt Smith</p>
          <div className="mb-6">
            <p className="mb-4 text-lg font-bold">Biography</p>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Nesciunt
              eos illum delectus provident doloremque velit? In, magni! Corporis
              sunt, pariatur repellendus quis sed ex, rem, at aliquam doloremque
              et harum! Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Nesciunt eos illum delectus provident doloremque velit? In, magni!
              Corporis sunt, pariatur repellendus quis sed ex, rem, at aliquam
              doloremque et harum! Lorem ipsum dolor sit amet consectetur
              adipisicing elit. Nesciunt eos illum delectus provident doloremque
              velit? In, magni! Corporis sunt, pariatur repellendus quis sed ex,
              rem, at aliquam doloremque et harum!
            </p>
          </div>
          <RelatedMediaList title="Known For" />
        </div>
      </div>
    </div>
  );
};
export default PeoplePage;
