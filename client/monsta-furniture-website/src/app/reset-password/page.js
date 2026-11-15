import Breadcrumbs from "../components/common/Breadcrumbs";
import ResetPassword from "../components/auth-components/ResetPassword";

export const metadata = {
  title: "Reset Password",
  description: "Change your password",
};

export default function ResetPasswordPage() {
  return (
    <>
      <Breadcrumbs title="Reset Password" />

      <ResetPassword />
    </>
  );
}