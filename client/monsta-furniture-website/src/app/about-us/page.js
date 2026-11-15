import Breadcrumbs from "../components/common/Breadcrumbs";
import WelcomeSection from "../components/about-components/WelcomeSection";
import ClientReview from "../components/common/ClientReview";
import WhyChooseUs from "../components/about-components/WhyChooseUs";

export const metadata = {};

export default function ContactUs() {
  metadata.title= "About Us",
  metadata.description= "About Us Page"
  
  return (
    <>
      <Breadcrumbs title="About Us" />

      <WelcomeSection />
      <WhyChooseUs />

      <ClientReview />
    </>
  );
}