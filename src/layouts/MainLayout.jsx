
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageTransition from "../components/PageTransition";

export default function MainLayout() {
  return (
    <div className="flex min-h-screen w-full flex-col overflow-x-clip bg-cream">

      <Navbar />

      <main className="w-full min-w-0 flex-1">
        <PageTransition>
          <Outlet />
        </PageTransition>
      </main>

      <Footer />

    </div>
  );
}
