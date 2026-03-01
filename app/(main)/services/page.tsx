import ServiceCard from "@/components/layout/freelancers/freelancer/tabs/ServiceCard";
import FilterServices from "@/components/layout/services/FilterServices";
import HeroServices from "@/components/layout/services/HeroServices";
import CategorySlider from "@/components/layout/services/category/CategorySlider";

const ServicesPage = () => {
  return (
    <main className="container mx-auto px-4 mb-16">
      <HeroServices />

      <CategorySlider />

      <div className="mt-16 grid grid-cols-1 lg:grid-cols-[250px_1fr] gap-14">
        <FilterServices />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <ServiceCard />
          <ServiceCard />
          <ServiceCard />
          <ServiceCard />
          <ServiceCard />
          <ServiceCard />
        </div>
      </div>
    </main>
  );
};

export default ServicesPage;
