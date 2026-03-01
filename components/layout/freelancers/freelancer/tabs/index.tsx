"use client";
import { useState } from "react";
import MyBusinessTabContent from "./content/MyBusinessTabContent";
import MyProjectsTabContent from "./content/MyProjectsTabContent";
import MyServicesTabContent from "./content/MyServicesTabContent";
import TabsList from "./TabsList";
import WhoAmITabContent from "./content/WhoAmITabContent";
import BalanceTabContent from "./content/BalanceTabContent";

export type TabsProps = {
  whoAmI: boolean;
  myBusiness: boolean;
  myServices: boolean;
  myProjects: boolean;
  balance: boolean;
};

const Tabs = () => {
  const [tabs, setTabs] = useState<TabsProps>({
    whoAmI: true,
    myBusiness: false,
    myServices: false,
    myProjects: false,
    balance: false,
  });

  return (
    <>
      <TabsList tabs={tabs} setTabs={setTabs} />

      {tabs.whoAmI && <WhoAmITabContent />}

      {tabs.myBusiness && <MyBusinessTabContent />}

      {tabs.myServices && <MyServicesTabContent />}

      {tabs.myProjects && <MyProjectsTabContent />}
    </>
  );
};

export default Tabs;
