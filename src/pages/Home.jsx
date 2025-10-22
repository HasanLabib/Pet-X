import React from 'react';
import Hero from '../components/Hero/Hero';
import ScrollAnimation from '../components/Scroll/ScrollAnimation';
import Services from '../components/services/Services';
import useServiceHook from '../Hooks/useServiceHook';

const Home = () => {
    const { service } = useServiceHook();
    let newservice=service.filter(service=>service.serviceId!=4 && service.serviceId!=5)
    return (
        <div>
            <ScrollAnimation delay={0.4}><Hero/></ScrollAnimation>
            <ScrollAnimation delay={0.4}><Services service={newservice}/></ScrollAnimation>
            
        </div>
    );
};

export default Home;