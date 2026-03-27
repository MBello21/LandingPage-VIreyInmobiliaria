import { Outlet } from "react-router-dom"
import ScrollToTop from "../Components/ScrollToTop/ScrollToTop"
import { Navbar } from "../Components/Navbar/Navbar"

export const Layout = () =>{
    return(
        <ScrollToTop>
            <Navbar/>
            <Outlet/>
        </ScrollToTop>
    )
}