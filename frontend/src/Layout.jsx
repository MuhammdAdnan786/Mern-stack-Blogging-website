import { Routes, Route, Outlet } from "react-router-dom";
import Navbar from "./components/navigation";

function Layout() {
  return (
    <div>
      <Navbar />
      <Outlet />
    </div>
  );
}
export default Layout;