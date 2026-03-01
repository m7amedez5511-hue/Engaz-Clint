import Link from "next/link";
import { Rating } from "@smastrom/react-rating";
import Image from "next/image";
import { eyeIcon, heartIcon, pictureIcon } from "@/icons";

const FreelancerCard = () => {
  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 p-6 flex flex-col">
      {/* Avatar and Name */}
      <div className="flex items-center mb-4">
        <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-primary">
          <img
            src="https://via.placeholder.com/50"
            alt="Freelancer"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="mr-4 text-right">
          <h5 className="text-xl font-semibold">محمود رمضان</h5>
          <p className="text-primary mt-1">مطور واجهات أمامية</p>
          <div className="flex items-center justify-start mt-2">
            <Rating style={{ maxWidth: 100 }} value={4} readOnly />
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="flex justify-between text-gray-600 text-sm mb-4">
        <div className="flex items-center gap-1">
          <Image src={heartIcon} alt="Likes" width={16} height={16} />
          <span>153</span>
        </div>
        <div className="flex items-center gap-1">
          <Image src={eyeIcon} alt="Views" width={16} height={16} />
          <span>153</span>
        </div>
        <div className="flex items-center gap-1">
          <Image src={pictureIcon} alt="Projects" width={16} height={16} />
          <span>153</span>
        </div>
      </div>

      {/* Bio */}
      <p className="text-gray-700 text-sm mb-6 flex-grow">
        “أنا مينا مصمم واجهات مستخدم بخبرة سنتين وسأكون سعيدًا للعمل معكم عبر موقع
        أنجز، فقط تواصل معي.”
      </p>

      {/* Profile Button */}
      <Link href="/freelancers/1" className="btn btn-primary text-white">
        الملف الشخصي
      </Link>
    </div>
  );
};

export default FreelancerCard;
