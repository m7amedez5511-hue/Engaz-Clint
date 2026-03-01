"use client";
import { supportIcon } from "@/icons";
import Image from "next/image";
import ChatSupport from "./ChatSupport";
import { useState } from "react";

const Support = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSupportChat = () => setIsOpen(!isOpen);

  return (
    <div>
      <button
        className="fixed bottom-10 right-5 size-16 p-3 bg-primary shadow-2xl flex justify-center items-center rounded-full z-50"
        onClick={toggleSupportChat}
      >
        <Image src={supportIcon} alt="support" />
      </button>

      {isOpen && <ChatSupport />}
    </div>
  );
};

export default Support;
