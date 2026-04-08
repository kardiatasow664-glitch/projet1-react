import { Outlet } from "react-router-dom";
import Footer from "./Footer";
import Navbar from "./Navbar";
import Hero from "./Hero";


function Layout() {
    return(
<>
        <Navbar/>
        <main>
            <Outlet />
        </main>

        <Footer/>
        </>
    );
}

export default Layout;