import ChatFooter from "@/components/layout/chat/ChatFooter";
import ChatHeader from "@/components/layout/chat/ChatHeader";
import ChatSide from "@/components/layout/chat/ChatSide";
import IncomingMessage from "@/components/layout/chat/IncomingMessage";
import SentMeassage from "@/components/layout/chat/SentMeassage";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "الدردشة",
};

const ChatPage = () => {
  return (
    <div className="container gap-10 my-32 justify-between flex items-start">
      {/* sidebar */}
      <div className="   xl:w-[35%] md:w-[40%] sm:w-[100%] shadow-[0px_4px_5px_2px_#79C5EF61]">
      <ChatSide name="MOHAMED EZZ" personJop="front end"/>
      </div>






      {/* component */}
      <div className="flex-1 hidden lg:flex md:flex xl:flex mr-5 p-4 sm:p-6 justify-between flex flex-col rounded-2xl shadow-[0px_4px_5px_2px_#79C5EF61]">
        <ChatHeader
          name="محمود رمضان"
          status="متصل بالإنترنت - آخر ظهور، 2.02 مساءً"
        />
        <div
          id="messages"
          className="flex flex-col space-y-4 px-3 py-6 overflow-y-auto scrollbar-thumb-blue scrollbar-thumb-rounded scrollbar-track-blue-lighter scrollbar-w-2 scrolling-touch min-h-96 justify-end"
        >
          <IncomingMessage />
          <SentMeassage />
        </div>
        <ChatFooter />
      </div>
      
    </div>
  );
};

export default ChatPage;
