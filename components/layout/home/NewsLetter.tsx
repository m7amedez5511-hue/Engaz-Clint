import Button from "@/components/ui/Button";

const NewsLetter = () => {
  return (
    <div className="py-20 mt-32 bg-secondary">
      <div className="container">
        <div className="flex flex-col items-center gap-4">
          <h2 className="text-center text-4xl font-semibold">
            الاشتراك في النشرة الإخبارية
          </h2>
          <p className="text-gray-400">
            اشترك في النشرة الإخبارية لدينا للحصول على أعمال ومشاريع مستقلة
            جديدة
          </p>
          <form className="flex flex-col items-center gap-8 w-full max-w-96 mt-14">
            <input
              type="email"
              placeholder="البريد الإلكتروني"
              className="w-full px-4 py-2 rounded-lg border-2 border-gray-200 focus:outline-none focus:border-primary"
            />

            <Button type="submit">اشترك</Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default NewsLetter;
