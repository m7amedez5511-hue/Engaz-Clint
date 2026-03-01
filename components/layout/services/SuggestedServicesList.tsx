import ServiceCard from "../freelancers/freelancer/tabs/ServiceCard";

const SuggestedServicesList = () => {
  return (
    <div className="mt-8">
      <h3>خدمات مقترحة</h3>
      <div className="mt-6 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        <ServiceCard />
        <ServiceCard />
        <ServiceCard />
      </div>
    </div>
  );
};

export default SuggestedServicesList;
