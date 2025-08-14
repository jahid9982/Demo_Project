import React from 'react';

const Footer = () => {
    return (
        <div>
            <footer
                className=" text-xl font-black py-10 px-4"
                style={{
                    backgroundImage:
                        "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e')",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundRepeat: "no-repeat",
                }}
            >
                <div className="max-w-6xl mx-auto text-center space-y-4 p-6 rounded-lg">
                    <h2 className="text-2xl font-bold">Stay Connected</h2>
                    <p>Follow us on social media and stay updated with our latest news.</p>
                    <div className="flex justify-center space-x-6 mt-4">
                        <a href="https://www.facebook.com/somoynews.tv " target="_blank" className="hover:text-blue-300 transition  ">Facebook</a>
                        <a target="_blank" href="https://x.com/i/flow/login" className="hover:text-blue-300 transition">Twitter</a>
                        <a target="_blank" href="https://www.instagram.com/accounts/login/?hl=en" className="hover:text-blue-300 transition">Instagram</a>
                    </div>
                    <p className="text-sm mt-6">&copy; {new Date().getFullYear()} MyCompany. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
};

export default Footer;