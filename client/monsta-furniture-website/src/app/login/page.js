import Breadcrumbs from "../components/common/Breadcrumbs";
import LoginForm from "../components/auth-components/LoginForm";

export const metadata = {
  title: "Login",
  description: "Login Page",
};

export default function LoginPage() {
  return (
    <>
      <Breadcrumbs title="Login" />

      <LoginForm />
    </>
  );
}