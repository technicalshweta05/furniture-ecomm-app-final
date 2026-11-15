import Breadcrumbs from "../components/common/Breadcrumbs";
import ForgotPassword from "../components/auth-components/ForgotPassword";

export const metadata = {
  title: "Forgot Password",
  description: "Reset your password",
};

export default function ForgotPasswordPage() {
  return (
    <>
      <Breadcrumbs title="Forgot Password" />

      <ForgotPassword />
    </>
  );
}