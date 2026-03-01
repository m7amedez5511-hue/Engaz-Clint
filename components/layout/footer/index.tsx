import Image from "next/image";
import Link from "next/link";
import {
  facebookIcon,
  instagramIcon,
  linkedinIcon,
  supportIcon,
  twitterIcon,
} from "@/icons";
import {
  mastercardImg,
  orangeImg,
  paypalImg,
  visaImg,
  vodafoneImg,
} from "@/images";
import Logo from "../header/Logo";

const Footer = () => {
  return (
    <footer className="bg-white pt-20 relative border-t border-gray-300">
      <div className="footer container">
        <aside>
          <div className="w-40 md:w-60">
            <Logo />
          </div>
          <p className="my-4">
            نظام سوق مستقل قوي مع القدرة على تغيير <br /> المستخدمين (الموظفون
            المنجزين والعملاء)
          </p>
          <nav className="flex justify-center items-center gap-2 mx-auto">
            <a
              href="/"
              className="size-10 rounded-full flex justify-center items-center hover:bg-primary hover:text-white transition"
            >
              <Image src={facebookIcon} alt="facebook" />
            </a>
            <a
              href="/"
              className="size-10 rounded-full flex justify-center items-center hover:bg-primary hover:text-white transition"
            >
              <Image src={twitterIcon} alt="twitter" />
            </a>
            <a
              href="/"
              className="size-10 rounded-full flex justify-center items-center hover:bg-primary hover:text-white transition"
            >
              <Image src={instagramIcon} alt="instagram" />
            </a>
            <a
              href="/"
              className="size-10 rounded-full flex justify-center items-center hover:bg-primary hover:text-white transition"
            >
              <Image src={linkedinIcon} alt="linkedin" />
            </a>
          </nav>
        </aside>
        <nav>
          <h5 className="footer-title">المساعدة و الدعم</h5>
          <Link href="/help-center" className="link link-hover">
            مركز المساعدة
          </Link>
          <Link href="/auth/register" className="link link-hover">
            اتصل بنا
          </Link>
        </nav>
        <nav>
          <h5 className="footer-title">روابط قصيرة</h5>
          <Link href="/" className="link link-hover">
            عن انجاز
          </Link>
          <Link href="/auth/register" className="link link-hover">
            الخصوصية
          </Link>
          <Link href="/auth/register" className="link link-hover">
            مجتمع انجاز
          </Link>
          <Link href="/auth/register" className="link link-hover">
            شروط الخدمة
          </Link>
          <Link href="/auth/register" className="link link-hover">
            كيف يضمن انجاز جقوقك
          </Link>
        </nav>
        <div className="flex justify-between items-center w-full pl-8">
          <nav>
            <h5 className="footer-title">وسائل السحب</h5>
            <div className="grid grid-cols-3 items-center gap-4">
              <Image
                src={orangeImg}
                alt="orange"
                priority
                className="size-10"
              />
              <Image
                src={paypalImg}
                alt="paypal"
                priority
                className="size-10"
              />
              <Image
                src={vodafoneImg}
                alt="vodafone"
                priority
                className="size-10"
              />
              <Image src={visaImg} alt="visa" priority className="size-10" />
            </div>
          </nav>
          <nav>
            <h5 className="footer-title">وسائل الدفع</h5>
            <div className="grid grid-cols-3 items-center gap-4">
              <Image
                src={mastercardImg}
                alt="mastercard"
                priority
                className="size-10"
              />
              <Image
                src={paypalImg}
                alt="paypal"
                priority
                className="size-10"
              />
              <Image src={visaImg} alt="visa" priority className="size-10" />
              <Image
                src={vodafoneImg}
                alt="vodafone"
                priority
                className="size-10"
              />
            </div>
          </nav>
        </div>
      </div>

      <aside className="bg-gray-100 py-6 mt-6">
        <div className="container flex flex-col md:flex-row justify-between items-center gap-2">
          <p>جميع الحقوق محفوظة.</p>
          <p>2024 All rights reserved &copy;</p>
        </div>
      </aside>
    </footer>
  );
};

export default Footer;
