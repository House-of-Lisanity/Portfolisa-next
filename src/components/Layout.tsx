import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { ReactNode } from "react";

type LayoutProps = {
  children: ReactNode;
};

export default function Layout({ children }: LayoutProps) {
  return (
    <>
      <Nav />
      {children}
      <Footer />
    </>
  );
}
