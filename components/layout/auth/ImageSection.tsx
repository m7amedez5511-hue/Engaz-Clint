import Image, { StaticImageData } from "next/image";

type Props = {
  imgSrc: StaticImageData;
};

const ImageSection = ({ imgSrc }: Props) => {
  return (
    <div>
      <Image src={imgSrc} alt="sign" priority style={{ width: "100%" }} />
    </div>
  );
};

export default ImageSection;
