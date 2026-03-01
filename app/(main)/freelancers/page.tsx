import { Metadata } from "next";
import FreelancersList from "@/components/layout/freelancers/FreelancersList";

export const metadata: Metadata = {
  title: "المنجزين",
};

const FreelancersPage = () => {
  return (
    <main className="container mx-auto px-4 pt-40 pb-10">
      <h1 className="text-center text-3xl md:text-4xl font-bold mb-8">
        ستجد هنا أفضل المنجزين
      </h1>
      <FreelancersList />
    </main>
  );
};

export default FreelancersPage;
