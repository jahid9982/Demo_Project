import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from '../Sheard/Header/Header';
import Footer from '../Sheard/Footer/Footer';

const Main = () => {
    return (
        <div>
            <Header></Header>
            <div >
                <Outlet></Outlet>
            </div>
            <Footer></Footer>
        </div>
    );
};

export default Main;