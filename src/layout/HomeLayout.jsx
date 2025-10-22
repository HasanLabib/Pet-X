import React from 'react';
import NavBar from '../components/NavBar';

const HomeLayout = () => {
    return (
        <div>
            <section className='nav-section'>
                <header>
                    <nav>
                    <NavBar/>
                    </nav>
                </header>
            </section>
            <section></section>
            <section></section>
        </div>
    );
};

export default HomeLayout;