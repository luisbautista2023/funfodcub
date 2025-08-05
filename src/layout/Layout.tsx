import { Outlet } from "react-router";
import NavBar from "../shared/components/navbar/NavBar";
import Footer from "../shared/components/footer/Footer";
import "./layout.scss";

const Layout = () => {
  return (
    <div className="layout-container">
      <NavBar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
