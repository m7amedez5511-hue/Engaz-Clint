import Image from "next/image";
import Button from "@/components/ui/Button";
import { heroImg } from "@/images";

const HeroSection = () => {
  return (
    <div className="bg-[#E7844B26] flex items-center min-h-[500px] lg:min-h-[750px] [clip-path:polygon(50%_0%,100%_0,100%_100%,50%_90%,25%_95%,0%_87%,0_0)]">
      <div className="container">
        <div className="flex justify-around items-center">
          <div>
            <h1 className="text-4xl font-black">هل تبحث عن المنجزين؟</h1>
            <p className="my-8">
              قم بتوظيف منجزين رائعين وبسرعة. يساعدك{" "}
              <span className="text-primary">انجاز</span> <br /> على توظيف نخبة
              من المستقلين في أي لحظة
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4">
              <label className="input flex items-center gap-2 border-gray-300 focus-within:border-primary focus-within:outline-none w-96">
                <input
                  type="text"
                  className="grow"
                  placeholder="بحث عن العمل الحر"
                />
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 16 16"
                  fill="currentColor"
                  className="w-4 h-4 opacity-70"
                >
                  <path
                    fillRule="evenodd"
                    d="M9.965 11.026a5 5 0 1 1 1.06-1.06l2.755 2.754a.75.75 0 1 1-1.06 1.06l-2.755-2.754ZM10.5 7a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0Z"
                    clipRule="evenodd"
                  />
                </svg>
              </label>

              <Button type="button">وظف منجزين</Button>
            </div>
          </div>

          <div className="bg-primary size-[320px] rounded-full hidden lg:flex justify-center items-end relative">
            <Image src={heroImg} alt="hero" priority />
            <div className="size-12 bg-primary rounded-full absolute -left-8"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
