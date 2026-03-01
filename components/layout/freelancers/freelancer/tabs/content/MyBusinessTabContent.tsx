import BusinessCard from "../BusinessCard";

const MyBusinessTabContent = () => {
  return (
    <div className="py-10 mt-4">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <BusinessCard />
        <BusinessCard />
        <BusinessCard />
        <BusinessCard />
        <BusinessCard />
        <BusinessCard />
      </div>
    </div>
  );
};

export default MyBusinessTabContent;
