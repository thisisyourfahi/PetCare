import React from 'react';
import pet from '../../assets/pet.webp'

const Nav = () => {
    return (
        <div className="navbar bg-base-100 shadow-sm">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex="-1"
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                        <li className='hover:bg-primary hover:text-primary-content rounded-sm'><a>Found</a></li>
                        <li className='hover:bg-primary hover:text-primary-content rounded-sm'><a>Lost</a></li>
                        <li className='hover:bg-primary hover:text-primary-content rounded-sm'><a>Vendors</a></li>
                    </ul>
                </div>
                <div className='flex items-center gap-2'>
                    <img src={pet} className='w-[40px]' />
                    <a className="text-xl">Pet Care</a>
                </div>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1">
                    <li className='hover:bg-primary hover:text-primary-content rounded-sm'><a>Found</a></li>
                    <li className='hover:bg-primary hover:text-primary-content rounded-sm'><a>Lost</a></li>
                    <li className='hover:bg-primary hover:text-primary-content rounded-sm'><a>Vendors</a></li>
                </ul>
            </div>
            <div className="navbar-end">
                <a className="btn btn-primary btn-outline border-r-0 rounded-r-none">Login</a>
                <a className="btn btn-primary btn-outline border-l-0 rounded-l-none">Register</a>
            </div>
        </div>
    );
};

export default Nav;