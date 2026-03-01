import Image, { StaticImageData } from "next/image";
import { FaArrowRightLong } from "react-icons/fa6";
import { IoIosArrowRoundForward } from "react-icons/io";

type FreelanceItemProps = {
  imgSrc: StaticImageData;
  name: string;
  jobTitle: string;
};

const FreelanceItem = ({ imgSrc, name, jobTitle }: FreelanceItemProps) => {
  return (
    <div className="card px-0 shadow-xl mb-8">
      <figure>
        <Image src={imgSrc} alt={name} priority className="w-full" />
      </figure>
      <div className="p-6 flex justify-between items-center">
        <div className="flex flex-col items-start">
          <h2 className="my-2">{name}</h2>
          <p>{jobTitle}</p>
        </div>
        <button type="button">
          <IoIosArrowRoundForward size="2.5em" className="text-primary" />
        </button>
      </div>
    </div>
  );
};

export default FreelanceItem;
