import styles from "./Sidebar.module.css";
import Logo from "./Logo";
import AppNav from "./AppNav";
import Footer from "./Footer";
import { Outlet } from "react-router-dom";

function SideBar() {
  return (
    <div className={styles.sidebar}>
      <Logo />
      <AppNav />

      <Outlet />
      <Footer>
        <p className={styles.copyright}>
          &copy; Copyright {new Date().getFullYear()} by worldwise
        </p>
      </Footer>
      {/* <footer className={styles.footer}></footer> */}
    </div>
  );
}

export default SideBar;
