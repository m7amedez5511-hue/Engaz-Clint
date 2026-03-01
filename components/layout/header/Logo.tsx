import Link from "next/link";
import Image from "next/image";
import { logoImg } from "@/images";

const Logo = ({ className = "w-36" }: { className?: string }) => {
  return (
    <Link href="/home" className={`block ${className}`}>
      <Image src={logoImg} alt="Engaz" priority className="w-full" />
    </Link>
  );
};

export default Logo;
