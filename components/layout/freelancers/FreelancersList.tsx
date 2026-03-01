import FreelancerCard from "./FreelancerCard";

const FreelancersList = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
      {[...Array(9)].map((_, index) => (
        <FreelancerCard key={index} />
      ))}
    </div>
  );
};

export default FreelancersList;
