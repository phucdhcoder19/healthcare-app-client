import React, { useState } from 'react';
import Modal from '../components/ui/Modal'; // Assuming you have a Modal component
const SpecialOffersSection = () => {
  const [selectedOffer, setSelectedOffer] = useState(null);
  return (
    <section className="bg-white text-black px-8 py-8">
      <div className='flex justify-between items-center mb-8'>
        <h3 className="text-5xl font-bold">Ưu đãi đặc biệt</h3>
        <div><a href="#" className="text-blue-500">Xem tất cả ưu đãi</a></div>
      </div>
      <div className='flex justify-between gap-4'>
        <div className="w-[400px] h-[190px] rounded-lg p-4 flex flex-col justify-between
         bg-[url('https://cdn.diag.vn/2025/03/972c2c46-group-1.png')] bg-cover bg-center bg-blue-600">
          <h1 className='text-3xl font-bold text-white'>Giảm đến 1.800.000đ</h1>
          <p className='text-white text-lg font-light'>Cho combo gói xét nghiệm tổng quát và
            Tầm soát ung thư
          </p>
          <div className='flex justify-between bg-white p-2 rounded-lg'>
            <h2 className='bg-red-600 text-lg text-white px-2 rounded-lg'>Hot sale</h2>
            <button
              onClick={() =>
                setSelectedOffer({
                  detail: 'Áp dụng cho gói tổng quát + ung thư. Ưu đãi đến 31/07.',
                  img: 'https://cdn.diag.vn/2025/06/666dd526-1.png'
                })
              }
              className="text-black font-medium hover:underline"
            >
              Xem chi tiết
            </button>
          </div>
        </div>
        <div className="w-[400px] h-[190px] rounded-lg p-4 flex flex-col justify-between
         bg-[url('https://cdn.diag.vn/2025/03/972c2c46-group-1.png')] bg-cover bg-center bg-gradient-to-r from-orange-300 to-orange-400">
          <h1 className='text-3xl font-bold text-white'>Giảm đến 500.000đ</h1>
          <p className='text-white text-lg font-light'>Cho combo ký sinh trùng và
            dị ứng
          </p>
          <div className='flex justify-between bg-white p-2 rounded-lg'>
            <h2 className='bg-red-600 text-lg text-white px-2 rounded-lg'>Hot sale</h2>
             <button
              onClick={() =>
                setSelectedOffer({
                  detail: 'Áp dụng cho gói tổng quát + ung thư. Ưu đãi đến 31/07.',
                  img: 'https://cdn.diag.vn/2025/06/203f38fa-2.png'
                })
              }
              className="text-black font-medium hover:underline"
            >
              Xem chi tiết
            </button>
          </div>
        </div>
        <div className="w-[400px] h-[190px] rounded-lg p-4 flex flex-col justify-between
         bg-[url('https://cdn.diag.vn/2025/03/972c2c46-group-1.png')] bg-cover bg-center bg-blue-600">
          <h1 className='text-3xl font-bold text-white'>Giảm đến 30%đ</h1>
          <p className='text-white text-lg font-light'>Cho dịch vụ khám và chuẩn đoán hình ảnh vào khung giờ chiều
          </p>
          <div className='flex justify-between bg-white p-2 rounded-lg'>
            <h2 className='bg-red-600 text-lg text-white px-2 rounded-lg'>Hot sale</h2>
            <button
              onClick={() =>
                setSelectedOffer({
                  detail: 'Áp dụng cho gói tổng quát + ung thư. Ưu đãi đến 31/07.',
                  img: 'https://cdn.diag.vn/2025/06/655e6af9-3.png'
                })
              }
              className="text-black font-medium hover:underline"
            >
              Xem chi tiết
            </button>
          </div>
        </div>

      </div>
      <Modal
        isOpen={!!selectedOffer}
        onClose={() => setSelectedOffer(null)}
        title={selectedOffer?.title}
        img={selectedOffer?.img}
      >
        <p>{selectedOffer?.detail}</p>
      </Modal>
    </section>
  )
}

export default SpecialOffersSection;  
