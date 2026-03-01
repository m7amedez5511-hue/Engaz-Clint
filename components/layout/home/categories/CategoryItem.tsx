import Image, { StaticImageData } from "next/image";
import Link from "next/link";

type CategoryItemProps = {
  imgSrc: StaticImageData;
  title: string;
  service?: boolean;
};

const CategoryItem = ({ imgSrc, title, service }: CategoryItemProps) => {
  return (
    <Link
      href="/"
      className={`bg-white border border-gray-300 p-4 rounded-md flex items-center gap-2 hover:bg-primary hover:text-white transition ${
        service ? "flex-col gap-4" : ""
      }`}
    >
      <Image src={imgSrc} alt={title} priority className="size-14" />
      <h3 className="font-semibold">{title}</h3>
      {service && <p className="text-lg">2000 خدمة</p>}
    </Link>
  );
};

export default CategoryItem;
