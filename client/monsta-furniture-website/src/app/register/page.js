import Breadcrumbs from "../components/common/Breadcrumbs";
import RegisterForm from "../components/auth-components/RegisterForm";

export const metadata = {
  title: "Register",
  description: "Register Page",
};

export default function RegisterPage() {
  return (
    <>
      <Breadcrumbs title="Register" />

      <RegisterForm />
    </>
  );
}