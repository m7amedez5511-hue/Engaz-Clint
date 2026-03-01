import { loveIcon, watchIcon } from "@/icons";
import Image from "next/image";
import Link from "next/link";

const BusinessCard = () => {
  return (
    <Link href={'/freelancers/works'} className="card shadow-xl">
      <figure>
        <img
          src="https://s3-alpha-sig.figma.com/img/6356/6a55/aba1a64edd822419a6660793d2c7d49a?Expires=1718582400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=DK1vdYioEajMD2nIVUJplx7ojuOj9hZiSQTlyHzQJh~jMP92Y9DCkBer8qOc9m7aK3P6JBEC~l7uxPck21SahDV6hIoFS2JNE0EKbimiK9WQxTC8NOzfC1u4PuFGOu3~KNi-WVaF9cdIbpcGXxITLJg~twxeybakKSGxZdj4vag6UCqxcquNx80sFJOgLOiI1Jv~bU~IfIdt6bEj55KlqhMYueSWdwQH2ic0frl2u083VU93jZSJPeQq57XGYw1UyNs6llzu6HTlt7Ug3ZIKk2WpPFRzfrfntcvM3VF7tbxwn7-yjfi1YxVYJIU-Afpo1SO3yZlExQ4QYye7EuclBw__"
          alt="Shoes"
        />
      </figure>
      <div className="card-body py-4">
        <p>Vibrafy E-Commerce UI/UX Design Case Study</p>
        <div className="mt-4 flex items-center gap-4">
          <div className="flex  items-center gap-2">
            <Image src={watchIcon} alt="watch" width={22} />
            <span>7</span>
          </div>
          <div className="flex items-center gap-2">
            <Image src={loveIcon} alt="love" width={16} />
            <span>7</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default BusinessCard;
