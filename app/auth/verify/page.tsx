import { Metadata } from "next";

import ImageSection from "@/components/layout/auth/ImageSection";
import VerifyForm from "@/components/layout/auth/VerifyForm";
import { verifyImg } from "@/images";

export const metadata: Metadata = {
  title: "التحقق",
};

const VerifyPage = () => {
  return (
    <div className="flex flex-col-reverse lg:grid lg:grid-cols-2 items-center gap-20 mb-10">
      <div className="flex flex-col gap-2 w-full">
        <div className="text-center">
          <h1>كود التحقق</h1>
          <p className="my-4 leading-7">
            أدخل كود التحقق المكون من 6 ارقام الذي ارسل الي <br />{" "}
            **************
          </p>
        </div>

        <VerifyForm />
      </div>
      <div>
        <ImageSection imgSrc={verifyImg} />
      </div>
    </div>
  );
};

export default VerifyPage;
