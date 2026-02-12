import Navbar from "@/components/navbar";
import { Outlet } from "react-router";

export default function Layout() {
  return (
    <main className="max-w-6xl mx-auto">
      <Navbar />
      <Outlet />
    </main>
  );
}
