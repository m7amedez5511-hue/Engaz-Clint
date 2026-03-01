import { cartIcon } from "@/icons";
import Image from "next/image";
import CartItem from "./CartItem";
import Button from "@/components/ui/Button";
import Link from "next/link";

const CartList = () => {
  return (
    <section>
      <h4 className="flex items-center gap-2">
        <Image src={cartIcon} alt="cart" width={52} />
        <span>عربة التسوق</span>
      </h4>
      <div className="w-full mx-auto mt-14">
        <div className="hidden lg:grid grid-cols-2 py-6">
          <div className="font-bold text-xl leading-8">الخدمة</div>
          <p className="font-bold text-xl leading-8 flex items-center justify-between">
            <span className="w-full max-w-[260px] text-center">السعر</span>
            <span className="w-full max-w-[260px] text-center">الكمية</span>
            <span className="w-full max-w-[260px] text-center">
              المجموع الفرعي
            </span>
          </p>
        </div>

        <CartItem />
      </div>

      <div className="flex flex-col gap-8 mb-8">
        <div className="flex items-center gap-8">
          <h3 className="w-[70%]">المجموع الفرعي للطلب:</h3>
          <h3>5$</h3>
        </div>
        <div className="flex items-center gap-8">
          <h3 className="w-[70%]">أضافات :</h3>
          <h3>5$</h3>
        </div>
        <div className="flex items-center gap-8">
          <h3 className="w-[70%]">القيمة الكلية :</h3>
          <h3>10$</h3>
        </div>
      </div>

      <Link href={"/cart/pay"} className="">
        <Button type="button">الدفع</Button>
      </Link>
    </section>
  );
};

export default CartList;
