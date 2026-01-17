import { Layout } from "@components/refine-ui/layout/layout";
import { ReactNode } from "react";


type DashboardLayoutProps = {
  children: ReactNode;
};

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <div>
        <Layout>
     
             {children}
        </Layout>
     
    </div>
  );
}