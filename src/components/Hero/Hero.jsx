import React from 'react';
import heroImg from '../../assets/hero.jpg'

const Hero = () => {
    return (
        <div>
            <div className="hero bg-base-200 min-h-screen">
                <div className="hero-content flex-col lg:flex-row-reverse">
                    <img
                        src={heroImg}
                        className="max-w-md md:w-full rounded-lg shadow-2xl"
                    />
                    <div>
                        <h1 className="text-5xl font-bold">Pet Care - Lost & Found Pet Management System</h1>
                        <p className="py-6">
                            Empowers users to instantly post "Lost" or "Found" reports featuring high-quality photos, GPS-tagged locations, and unique physical identifiers to accelerate reunifications. <br />
                            Provides a curated marketplace where users can access detailed vendor profiles
                        </p>
                        <button className="btn btn-primary">Get Started</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Hero;