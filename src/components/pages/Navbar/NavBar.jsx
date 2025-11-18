import { useNavigate } from "react-router-dom";
import styles from './NavBar.module.css'

const NavBar = () => {
    const navigate = useNavigate();
    const handleClick = (value = "") => navigate(`/${value}`);

    return(
        <div className={styles.mainBar}>
            <h1 onClick={() => handleClick()} className={styles.logo}>
                Yuvira Scent Gallery
            </h1>
            <ul className={styles.navlist}>
                <li onClick={() => handleClick("Mainhome")}>Home</li>
                <li onClick={() => handleClick("inventory")}>Inventory</li>
                <li onClick={() => handleClick("availableitems")}>Available items</li>
                 <li onClick={() => handleClick("Home")}>Issued items</li>
                <li onClick={() => handleClick("addinventory")}>Add inventory</li>
            </ul>

        </div>
    );
};

export default NavBar;