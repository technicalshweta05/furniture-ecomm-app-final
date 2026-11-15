import HeroSlider from "./components/home-components/HeroSlider";
import ChairCollection from "./components/home-components/ChairCollection";
import FeaturedProducts from "./components/home-components/FeaturedProducts";
import TrendingCollection from "./components/home-components/TrendingCollection";
import BestSellingProducts from "./components/home-components/BestSellingProducts";
import ServiceFeatures from "./components/home-components/ServiceFeatures";
import ClientReview from "./components/common/ClientReview";
import Newsletter from "./components/home-components/Newsletter";

export const metadata = {};


export default function Home() {

  metadata.title= "Monsta Furniture",
  metadata.description= "Furniture Store"

  return (
    <>
      <HeroSlider />
      <ChairCollection />
      <FeaturedProducts />
      <TrendingCollection />
      <BestSellingProducts />
      <ServiceFeatures />
      <ClientReview />
      <Newsletter />
    </>
  );
}