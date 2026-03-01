import { boxIcon, cartWhiteIcon, fullStarIcon } from "@/icons";
import { Rating } from "@smastrom/react-rating";
import Image from "next/image";
import Link from "next/link";

const ServiceCard = () => {
  return (
    <div className="card bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
      {/* Image Section */}
      <Link href={`/services/1`} className="block">
        <figure className="relative">
          <img
            src="https://via.placeholder.com/400x200"
            alt="Service Image"
            className="w-full h-52 object-cover"
          />
        </figure>
      </Link>

      {/* Content Section */}
      <div className="card-body py-4 px-5 flex flex-col">
        {/* Service Title */}
        <Link href={`/services/1`}>
          <h2 className="text-xl font-bold text-gray-800 hover:text-primary transition-colors mb-2">
            تصميم واجهة مستخدم بفيجما
          </h2>
        </Link>

        {/* Rating and Orders */}
        <div className="flex items-center text-gray-600 text-sm mb-4">
          <Image src={fullStarIcon} alt="Rate" width={20} height={20} />
          <span className="text-yellow-500 font-semibold mx-1">4.9</span>
          <span>(122)</span>
          <span className="mx-2">|</span>
          <Image src={boxIcon} alt="Orders" width={20} height={20} />
          <span className="ml-1">122 طلب</span>
        </div>

        {/* Add to Cart Button */}
        <button className="btn btn-primary text-white w-full flex items-center justify-center gap-2 mb-4">
          <Image src={cartWhiteIcon} alt="Cart" width={24} height={24} />
          <span>اضف الي العربة</span>
        </button>

        {/* Divider */}
        <div className="border-t border-gray-200 my-4"></div>

        {/* Freelancer Info */}
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full overflow-hidden">
            <img
              src="https://via.placeholder.com/100"
              alt="Freelancer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-grow">
            <h5 className="text-lg font-semibold">محمود رمضان</h5>
            <div className="flex items-center gap-1 text-sm text-gray-500">
              <Rating style={{ maxWidth: 80 }} value={5} readOnly />
              <span>(4.0)</span>
            </div>
          </div>
          <div className="text-right">
            <span className="text-xl font-bold text-primary">$5</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;
