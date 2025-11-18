import React from "react";
import Addinventory from "@/components/pages/Pages/Addinventory";
import Availableitems from "@/components/pages/Pages/Availableitems";
import Inventory from "@/components/pages/Pages/Inventory";
import { Route, Routes } from "react-router-dom";
import Home from "@/components/pages/Pages/Home";
import Mainhome from "@/components/pages/Pages/Mainhome";

const MainRoutes = () => {
    return (
        <Routes>

           <Route path="/" element={<Mainhome />} />
            <Route path="/Mainhome" element={<Mainhome/>} />
            <Route path="/home" element={<Home />} />
            <Route path="/addinventory" element={<Addinventory/>} />           
            <Route path="/availableitems" element={<Availableitems/>} />
            <Route path="/inventory" element={<Inventory/>} />
        
        
        </Routes>
    )
}

export default MainRoutes;