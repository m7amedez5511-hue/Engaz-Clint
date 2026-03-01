type ChatHeaderProps = {
  name: string;
  status: string;
};

const ChatHeader = ({ name, status }: ChatHeaderProps) => {
  return (
    <div className="flex sm:items-center justify-between py-3 border-b-2 border-gray-200">
      <div className="relative flex items-center space-x-4">
        <div className="relative">
          <span className="absolute text-green-500 right-0 bottom-0">
            <svg width={20} height={20}>
              <circle cx={8} cy={8} r={8} fill="currentColor" />
            </svg>
          </span>
          <img
            src="https://images.unsplash.com/photo-1549078642-b2ba4bda0cdb?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=3&w=144&h=144"
            alt=""
            className="w-10 sm:w-16 h-10 sm:h-16 rounded-full"
          />
        </div>
        <div className="flex flex-col leading-tight">
          <div className="text-xl mt-1 flex items-center">
            <span className="text-gray-700 mr-3">{name}</span>
          </div>
          <span className="text-gray-600">{status}</span>
        </div>
      </div>
      <div className="flex items-center space-x-2">
        <div className="dropdown">
          <button className="btn btn-square btn-ghost">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              className="inline-block w-5 h-5 stroke-current rotate-90"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z"
              ></path>
            </svg>
          </button>

          <ul
            tabIndex={0}
            className="dropdown-content z-[1] menu p-2 shadow rounded-box"
          >
            <li className="hover:bg-primary hover:text-white rounded-lg">
              <a>بلاغ</a>
            </li>
            <li className="hover:bg-primary hover:text-white rounded-lg">
              <a>حظر</a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ChatHeader;
