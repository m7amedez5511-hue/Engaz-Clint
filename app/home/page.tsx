import { Metadata } from "next";
import FeaturesSection from "@/components/layout/home/features/FeaturesSection";
import FeaturesSection2 from "@/components/layout/home/features/FeaturesSection2";
import HeroSection from "@/components/layout/home/HeroSection";
import WorksSlider from "@/components/layout/works/WorksSlider";
import CategoriesList from "@/components/layout/home/categories/CategoriesList";
import FreelancersSlider from "@/components/layout/home/freelancers/FreelancersSlider";
import NewsLetter from "@/components/layout/home/NewsLetter";

export const metadata: Metadata = {
  title: "الرئيسية",
};

const HomePage = () => {
  return (
    <main>
      <HeroSection />
      <FeaturesSection />
      <FeaturesSection2 />
      <WorksSlider />
      <CategoriesList />
      <FreelancersSlider />
      <NewsLetter />
    </main>
  );
};

export default HomePage;
