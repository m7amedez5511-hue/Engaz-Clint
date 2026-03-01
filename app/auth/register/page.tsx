import { Metadata } from "next";
import RegisterForm from "@/components/layout/auth/RegisterForm";
import SignupWithGoogle from "@/components/layout/auth/SignupWithGoogle";
import ImageSection from "@/components/layout/auth/ImageSection";
import { signImg } from "@/images";

export const metadata: Metadata = {
  title: "التسجيل",
};

const RegisterPage = () => {
  return (
    <div className="flex flex-col-reverse lg:grid lg:grid-cols-2 items-center gap-20">
      <div className="flex flex-col gap-2 w-full">
        <div className="text-center">
          <h1>انشيء حساب جديد</h1>
          <p className="my-2 text-sm">رجاء ادخل بياناتك لتسجيل الدخول</p>
          <SignupWithGoogle />
        </div>

        <RegisterForm />
      </div>
      <div>
        <ImageSection imgSrc={signImg} />
      </div>
    </div>
  );
};

export default RegisterPage;
