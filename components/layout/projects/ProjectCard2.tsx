import { dollerIcon, userIcon } from "@/icons";
import Image from "next/image";
import Link from "next/link";

const ProjectCard2 = () => {
  return (
    <Link
      href="/projects/1"
      className="block border border-gray-300 rounded-lg overflow-hidden hover:shadow-md transition-shadow duration-300"
    >
      <div className="flex flex-col md:flex-row items-start gap-4 p-4">
        {/* Avatar Section */}
        <div className="flex-shrink-0">
          <div className="avatar">
            <div className="w-20 h-20 rounded-full overflow-hidden">
              <img
                src="https://via.placeholder.com/50"
                alt="Project Avatar"
              />
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="flex flex-col gap-4 w-full">
          {/* Project Title */}
          <h4 className="text-primary text-xl font-semibold">نسخ الكتابة</h4>

          {/* Project Meta */}
          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
            <span>تم النشر: 05-05-2024</span>
            <span className="flex items-center gap-2">
              <Image src={userIcon} alt="user" width={16} height={16} />
              <span>مينا مرقص حمدي</span>
            </span>
            <span>عرض واحد</span>
            <span className="flex items-center gap-2">
              <Image src={dollerIcon} alt="dollar" width={16} height={16} />
              <span>100-200</span>
            </span>
          </div>

          {/* Project Description */}
          <p className="leading-7 text-gray-700">
            نحن نبحث عن كاتب محترف للعمل في مشروع مدته 6 أشهر يركز على بناء
            العلامة التجارية الشخصية لعملائنا. سيكون الكاتب مسؤولاً عن إنشاء
            ثلاث نصوص جذابة وجذابة.
          </p>

          {/* Tags and Skills */}
          <div className="flex flex-wrap items-center gap-2 mt-4">
            <div className="bg-gray-200 text-gray-700 px-2 py-1 rounded-md text-sm">
              عمل حر
            </div>
            <div className="flex items-center gap-1 text-sm">
              <span className="font-semibold">المهارات:</span>
              <span>كتابة المحتوى، الشعارات</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProjectCard2;
