import Breadcrumbs from "../components/common/Breadcrumbs";
import ContactMap from "../components/contact-components/ContactMap";
import ContactForm from "../components/contact-components/ContactForm";

export const metadata = {};

export default function ContactUs() {
  metadata.title= "Contact Us",
  metadata.description= "Contact Us Page"

  return (
    <>
      <Breadcrumbs title="Contact Us" />

      <ContactMap />

      <ContactForm />
    </>
  );
}