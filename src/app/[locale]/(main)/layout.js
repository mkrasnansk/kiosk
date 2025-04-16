import { MainLayout } from "@/components/root/MainLayout";

const Layout = async ({ children }) => {
  return (
    <>
      <MainLayout>{children}</MainLayout>
    </>
  );
};

export default Layout;
