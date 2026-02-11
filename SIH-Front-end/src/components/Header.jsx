import React from 'react';
import { FaBell, FaUser, FaSeedling } from 'react-icons/fa';

const Header = () => {
    return (
        <header className="bg-gradient-to-r from-primary to-accent text-white p-4 shadow-md sticky top-0 z-50">
            <div className="container mx-auto flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <div className="text-2xl">
                        <FaSeedling />
                    </div>
                    <div className="text-xl font-bold">कृषि-मित्र</div>
                </div>
                <div className="flex gap-4">
                    <button className="text-xl">
                        <FaBell />
                    </button>
                    <button className="text-xl">
                        <FaUser />
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;