import Image, { StaticImageData } from "next/image";
import Link from "next/link";

type WorkSliderItemProps = {
  imgSrc: StaticImageData;
  title: string;
  desc: string;
  price: number;
  id: number;
};

const WorkSliderItem = ({
  id,
  imgSrc,
  title,
  desc,
  price,
}: WorkSliderItemProps) => {
  return (
    <div className="bg-white py-5 px-10 flex flex-col justify-center items-center gap-8 text-center border border-gray-300 shadow-md rounded-md">
      <Image
        src={imgSrc}
        alt={`work_${id}`}
        priority
        className="text-primary"
      />
      <div>
        <h4 className="font-semibold">{title}</h4>
        <p className="mt-2 text-gray-400">{desc}</p>
      </div>
      <div className="flex justify-around items-center gap-4  w-full">
        <span className="text-gray-400">
          أعلى عرض <br /> {price} دولار
        </span>
        <Link href="/" className="link link-primary">
          قدم الأن
        </Link>
      </div>
    </div>
  );
};

export default WorkSliderItem;
