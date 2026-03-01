import Logo from "../header/Logo";

const AuthHeader = () => {
  return (
    <header className="flex justify-center py-8 mb-20 border-b border-gray-300">
      <Logo className="w-44" />
    </header>
  );
};

export default AuthHeader;
