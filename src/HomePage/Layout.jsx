import { Outlet, useLocation } from "react-router-dom";
//import Navbar from "../LoginRegPage/Navbar";
import NavbarMain from "../LoginRegPage/NavbarMain";
import Navbar from "../LoginRegPage/Navbar";

export default function Layout() {

    const location = useLocation();

     // Hide navbar on signup and login pages
    const hideNavbar = location.pathname === "/login" || location.pathname === "/signup" ? <Navbar/ > : <NavbarMain />;

  return (
    <>
      {hideNavbar && <NavbarMain />}
      <main style={{ paddingTop: "70px" }}>
        <Outlet />   {/* pages render here, navbar stays mounted */}
      </main>
    </>
  );
}