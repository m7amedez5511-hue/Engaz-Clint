import FreelancerDetails from "@/components/layout/freelancers/freelancer/FreelancerDetails";
import Tabs from "@/components/layout/freelancers/freelancer/tabs";

const FreelancerPage = () => {
  return (
    <div className="container mt-44 mb-20">
      <FreelancerDetails />

      <div className="tabs tabs-lifted tabs-lg border-primary mt-14">
        <Tabs />
      </div>
    </div>
  );
};

export default FreelancerPage;
