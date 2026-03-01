"use client"
import Image from "next/image";
import { Rating } from "@smastrom/react-rating";
import { aLotOfWorkIcon, oldUserIcon, verifiedUserIcon } from "@/icons";
import useAuth from "@/hooks/useAuth";

const FreelancerDetails = () => {
  const { user } = useAuth();
  console.log(user);
  
  const profilePic = user?.profilePic ? user?.profilePic :"https://static.vecteezy.com/system/resources/previews/020/911/740/original/user-profile-icon-profile-avatar-user-icon-male-icon-face-icon-profile-icon-free-png.png";
  const email = user?.email ?? "Email not provided";
  const username = user?.username !== null ? user?.username : "Not found";
  const aboutMe = user?.aboutMe !== null ? user?.aboutMe : "Not found";

  return (
    <div className="flex items-center gap-8">
      <div className="avatar">
        <div className="w-40 rounded">
          <img src={profilePic}
           alt={username }
            />
        </div>
      </div>
      <div>
        <h5 className="text-xl">
          {user?.username !== null ? user?.username : "Not found"}
          </h5>
        <div className="mt-2 mb-3">
          <Rating style={{ maxWidth: 100 }} value={5} readOnly />
        </div>
        <p>
        position

          </p>

        <div className="flex gap-6 my-4 itens-center">
          <Image
            src={verifiedUserIcon}
            alt="verified_user"
            priority
            width={30}
          />
          <Image src={oldUserIcon} alt="old_user" priority width={25} />
          <Image src={aLotOfWorkIcon} alt="a_lot_of_work" priority width={30} />
        </div>
      </div>
    </div>
  );
};

export default FreelancerDetails;
