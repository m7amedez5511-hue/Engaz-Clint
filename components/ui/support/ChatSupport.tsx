import IncomingMessage from "@/components/layout/chat/IncomingMessage";
import SentMeassage from "@/components/layout/chat/SentMeassage";
import HeaderSupportChat from "./HeaderSupportChat";
import FooterSupportChat from "./FooterSupportChat";
import './chat.css'

const ChatSupport = () => {
  return (
    <div className="mainChat w-96 fixed right-0 bottom-32  z-50 rounded-2xl overflow-hidden shadow-[0px_4px_5px_2px_#79C5EF61] bg-white">
      <HeaderSupportChat />
      <div className="p-4">
        <div className="flex flex-col space-y-4  py-6 overflow-y-auto scrollbar-thumb-blue scrollbar-thumb-rounded scrollbar-track-blue-lighter scrollbar-w-2 scrolling-touch min-h-80 justify-end">
          <IncomingMessage />
          <SentMeassage />
        </div>
        <FooterSupportChat />
      </div>
    </div>
  );
};

export default ChatSupport;
