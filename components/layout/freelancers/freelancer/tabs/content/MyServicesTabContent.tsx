import ServiceCard from "../ServiceCard";

const MyServicesTabContent = () => {
  return (
    <div className="py-10 mt-4">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <ServiceCard />
        <ServiceCard />
        <ServiceCard />
        <ServiceCard />
        <ServiceCard />
      </div>
    </div>
  );
};

export default MyServicesTabContent;
