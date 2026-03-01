import Image, { StaticImageData } from "next/image";

type FeatureItemProps = {
  imgSrc: StaticImageData;
  title: string;
  desc: string;
};

const FeatureItem = ({ imgSrc, title, desc }: FeatureItemProps) => {
  return (
    <div className="flex flex-col items-center gap-8 text-center">
      <div className="size-28 rounded-full flex justify-center items-center bg-secondary">
        <Image src={imgSrc} alt="title" />
      </div>
      <div>
        <h4>{title}</h4>
        <p className="mt-2 text-gray-400">{desc}</p>
      </div>
    </div>
  );
};

export default FeatureItem;
