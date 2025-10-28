// components/ui/Modal.jsx
import React from 'react';

const Modal = ({ isOpen, onClose, children, img }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center">
      <div className="bg-white rounded-lg max-w-xl w-full p-6 relative">
        <button onClick={onClose} className="absolute top-3 right-4 text-2xl text-gray-500 hover:text-black">&times;</button>
        <h2>Chi tiết khuyến mãi</h2>
        <hr className='my-4 w-full'/>
        <img src={img} alt="" />
          <div>{children}</div>
      </div>
    </div>
  );
};

export default Modal;
