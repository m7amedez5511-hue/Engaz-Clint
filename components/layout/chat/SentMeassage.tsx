const SentMeassage = () => {
  return (
    <div className="chat-message">
      <div className="flex items-end">
        <div className="flex flex-col space-y-2 max-w-xs mx-2 order-2 items-start">
          <div>
            <span className="px-6 py-3 rounded-full inline-block bg-primary text-white">
              مرحبًا!
            </span>
          </div>
          <div>
            <span className="px-6 py-3 rounded-full inline-block bg-primary text-white">
              أنا بخير وكيف حالك؟
            </span>
          </div>
        </div>
        <img
          src="https://images.unsplash.com/photo-1549078642-b2ba4bda0cdb?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=3&w=144&h=144"
          alt="My profile"
          className="w-6 h-6 rounded-full order-1"
        />
      </div>
    </div>
  );
};

export default SentMeassage;
