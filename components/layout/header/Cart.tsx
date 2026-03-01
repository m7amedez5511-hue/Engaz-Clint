import Image from "next/image";
import { cartIcon } from "@/icons";
import Link from "next/link";

const Cart = () => {
  return (
    <Link href="/cart" className="relative">
      <Image src={cartIcon} alt="cart" priority />
      <span className="absolute -top-1 -right-1 size-4 bg-red-500 text-white rounded-full text-xs flex justify-center items-center">
        1
      </span>
    </Link>
  );
};

export default Cart;
