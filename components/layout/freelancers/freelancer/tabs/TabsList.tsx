import Link from "next/link";
import { TabsProps } from ".";
import TabItem from "./TabItem";

export type TabsListProps = {
  tabs: TabsProps;
  setTabs: ({}: TabsProps) => void;
};

const TabsList = ({ tabs, setTabs }: TabsListProps) => {
  return (
    <div className="flex justify-between items-center ">
      <div className="flex flex-nowrap w-64 md:w-auto overflow-x-auto overflow-y-hidden ">
        <TabItem
          title="من أنا ؟"
          tab={tabs.whoAmI}
          handleClick={() => {
            setTabs({
              whoAmI: true,
              myBusiness: false,
              myServices: false,
              myProjects: false,
              balance: false,
            });
          }}
        />
        <TabItem
          title="أعمالي"
          tab={tabs.myBusiness}
          handleClick={() => {
            setTabs({
              whoAmI: false,
              myBusiness: true,
              myServices: false,
              myProjects: false,
              balance: false,
            });
          }}
        />
        <TabItem
          title="خدماتي"
          tab={tabs.myServices}
          handleClick={() => {
            setTabs({
              whoAmI: false,
              myBusiness: false,
              myServices: true,
              myProjects: false,
              balance: false,
            });
          }}
        />
        <TabItem
          title="مشاريعي"
          tab={tabs.myProjects}
          handleClick={() => {
            setTabs({
              whoAmI: false,
              myBusiness: false,
              myServices: false,
              myProjects: true,
              balance: false,
            });
          }}
        />
        {/* <TabItem
          title="الرصيد"
          tab={tabs.myProjects}
          handleClick={() => {
            setTabs({
              whoAmI: false,
              myBusiness: false,
              myServices: false,
              myProjects: false,
              balance: true,
            });
          }}
        /> */}
      </div>

      <Link href="/freelancers/1/amploymentInfo"  className="btn btn-primary text-white">وظفني</Link>
    </div>
  );
};

export default TabsList;
