import { categoryImg } from "@/images";
import CategoryItem from "./CategoryItem";
import Link from "next/link";

const CategoriesList = () => {
  return (
    <div className="container text-center my-20">
      <h2 className="text-3xl">
        اعثر على <span className="text-primary"> الاقسام </span> في كافة
        المجالات
      </h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 my-14">
        <CategoryItem imgSrc={categoryImg} title="تسويق الكتروني" />
        <CategoryItem imgSrc={categoryImg} title="تسويق الكتروني" />
        <CategoryItem imgSrc={categoryImg} title="تسويق الكتروني" />
        <CategoryItem imgSrc={categoryImg} title="تسويق الكتروني" />
        <CategoryItem imgSrc={categoryImg} title="تسويق الكتروني" />
        <CategoryItem imgSrc={categoryImg} title="تسويق الكتروني" />
        <CategoryItem imgSrc={categoryImg} title="تسويق الكتروني" />
        <CategoryItem imgSrc={categoryImg} title="تسويق الكتروني" />
      </div>
      <Link href="/" className="btn btn-primary text-white w-44">
        المزيد من الفئات
      </Link>
    </div>
  );
};

export default CategoriesList;
