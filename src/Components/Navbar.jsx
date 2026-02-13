import { useContext, useState } from 'react';
import './Nav.css';
import { MdDarkMode, MdLightMode } from "react-icons/md"; // Updated icons to match reference
import { Link, useNavigate } from "react-router-dom";
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Confirmation from './Confirmation'; 
import EditProfileModel from './EditProfileModel';
import Modecontext from '../Context/Modecontext';

function Navbar() {
    const navigate = useNavigate();
    const ctx = useContext(Modecontext);
    const loginData = JSON.parse(localStorage.getItem('loginData')) || {};
    const [showModal, setShowModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    
    const userInital = loginData.role ? loginData.role.charAt(0).toUpperCase() : "";

   const logoutHandler = () => {
    localStorage.removeItem("loginData");
    setShowModal(false);
    toast.success("Logged out successfully");
    
    setTimeout(() => {
        navigate("/login"); 
    }, 1500);
};

    return (
        <>
            <nav className={`navbar ${ctx.mode === "dark" ? "nav-dark" : "nav-light"}`}>
                <h1 className='logo'>BlogPost</h1>
            
                <ul className='ul'>
                    <li><Link to="/Homepage" className='link'>Home</Link></li>
                    {loginData.role === 'Admin' && (
                        <li><Link to="/CreatePost" className='link'>Newpost</Link></li>
                    )}
                    <li><Link to="/ExplorePosts" className='link'>Explorepost</Link></li>
                    <li><Link to="/User" className='link'>Manage Users</Link></li>
               
                    <li>
                        <span 
                            className='link' 
                            onClick={() => setShowModal(true)} 
                            style={{ cursor: 'pointer' }}
                        >
                            Logout
                        </span>
                    </li>
                </ul>

                <div className='nav-actions' style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                    <div className="mode-toggle" onClick={ctx.toggleMode} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' }}>
                        {ctx.mode === "dark" ? <MdLightMode /> : <MdDarkMode />}
                        <span>{ctx.mode === "dark" ? " Light" : " Dark"}</span>
                    </div>
                    
                    <div 
                        className='user-intial' 
                        onClick={() => setShowEditModal(true)} 
                        style={{ cursor: 'pointer' }}
                    >
                        {userInital}
                    </div>
                </div>
            </nav>

            {showEditModal && (
                <EditProfileModel
                    onClose={() => setShowEditModal(false)}
                    userId={loginData?.id}
                />
            )}

            {showModal && (
                <Confirmation
                    title="Logout?"
                    desc="You are about to log out, are you sure?"
                    onClose={() => setShowModal(false)}
                    onConfirm={logoutHandler}
                    confirmBtnText="Logout"
                />
            )}

            <ToastContainer 
                position="top-right"
                autoClose={1500}
                hideProgressBar={false}
                newestOnTop={true}
                closeOnClick
                pauseOnHover
            />
        </>
    );
}

export default Navbar;