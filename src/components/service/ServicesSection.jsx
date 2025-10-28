import React from 'react';
import { useNavigate } from 'react-router-dom';
import { services } from '../../data/servicesData';

const ServicesSection = () => {
  const navigate = useNavigate();

  const handleClick = (id) => {
    navigate(`/services/${id}`);
  };

  return (
    <div className="bg-white text-black px-8 py-8 flex flex-col">
      <div className="bg-blue-600 p-6 rounded-full mx-5">
        <h1 className="font-medium text-4xl text-white">Phòng Khám Đa Khoa</h1>
      </div>
      <div className="py-8 px-2 grid grid-cols-3 gap-0">
        {services.map((service) => (
          <div
            key={service.id}
            onClick={() => handleClick(service.id)}
            className="cursor-pointer flex flex-col p-4 w-full border border-blue-300 gap-2 hover:shadow-lg hover:border-blue-500 transition"
          >
            <img className="w-[60px] h-[60px]" src={service.img} alt="" />
            <h3 className="font-medium">{service.title}</h3>
            <p className="font-light">{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ServicesSection;
