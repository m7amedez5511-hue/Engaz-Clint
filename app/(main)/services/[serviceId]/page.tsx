import FreelancerInfo from "@/components/layout/services/FreelancerInfo";
import ServiceDetails from "@/components/layout/services/ServiceDetails";
import SuggestedServicesList from "@/components/layout/services/SuggestedServicesList";

const ServicePage = () => {
  return (
    <main className="my-32 container">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_350px] gap-8">
        <ServiceDetails />
        <FreelancerInfo />
      </div>
      <SuggestedServicesList />
    </main>
  );
};

export default ServicePage;
