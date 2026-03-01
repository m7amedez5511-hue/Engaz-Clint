import { Metadata } from "next";

import ImageSection from "@/components/layout/auth/ImageSection";
import LoginForm from "@/components/layout/auth/LoginForm";
import SignupWithGoogle from "@/components/layout/auth/SignupWithGoogle";
import { signImg } from "@/images";

export const metadata: Metadata = {
  title: "تسجيل الدخول",
};

const LoginPage = () => {
  return (
    <div className="flex flex-col-reverse lg:grid lg:grid-cols-2 items-center gap-20">
      <div className="flex flex-col gap-2 w-full">
        <div className="text-center">
          <h1>تسجيل الدخول</h1>
          <p className="my-2 text-sm">ليس لديك حساب؟ اشتراك</p>
          <SignupWithGoogle />
        </div>

        <LoginForm />
      </div>
      <div>
        <ImageSection imgSrc={signImg} />
      </div>
    </div>
  );
};

export default LoginPage;
