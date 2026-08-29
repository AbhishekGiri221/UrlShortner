import Chainimage from "../assets/Chainimage";
import { IoChevronDown } from "react-icons/io5";

import './Navbar.css';

function Navbar() {
    return (
        <>
            <div className="navbar-container">

                {/* ----> LOGO and TITLE section */}
                <div className="left-section">
                    <div className="left-part">
                        <Chainimage />
                    </div>

                    <div className="right-part">
                        <h1>Shortify</h1>
                        <span>URL Shortner</span>
                    </div>
                </div>

                {/* ---> Profile image section */}
                <div className="right-section">
                    <div className="profile-image">
                        {/* --- > inject profile image here < -------- */}
                    </div>
                    <div className="option">
                        <button> <IoChevronDown /> </button>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Navbar;