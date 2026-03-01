import Navbar from "./Navbar";
import Notifications from "./Notifications";
import Messages from "./Messages";
import Cart from "./Cart";
import Logo from "./Logo";
import AuthLinksDropdown from "./AuthLinksDropdown";
import LangDropdown from "./LangDropdown";
import CurrancyDropdown from "./CurrancyDropdown";
import Sidebar from "../sidebar";

const Header = () => {
  return (
    <header className="w-full xl:container fixed top-0 lg:top-4 left-0 lg:left-1/2 lg:-translate-x-1/2 z-50">
      <div className="flex justify-between items-center bg-white py-4 px-4 xl:px-10 rounded-md">
        <div className="flex items-center gap-4">

          <Sidebar />

          <Logo />

        </div>

        <Navbar className="hidden lg:block" />

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-3">
            <Cart />
            <Messages />
            <Notifications />
          </div>
          <div className="hidden lg:flex items-center gap-2">
            <AuthLinksDropdown />
            <LangDropdown />
            <CurrancyDropdown />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
