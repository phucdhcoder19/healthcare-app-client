import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthContext';

const ExpressCheckupSection = () => {
  const { authUser } = useContext(AuthContext);
  return (
    <div className='bg-white'>
      <h1 className='text-2xl font-medium px-4 py-8'>Đăng ký xét nghiệm nhanh chóng - Không chờ đợi</h1>
      <div className='grid grid-cols-[58%_42%] p-16 gap-4'>
        <div className='flex bg-gradient-to-t from-blue-50 to-blue-100 border rounded-lg'>
          <div className='flex flex-col w-[400px] gap-2 p-8'>
            <h2 className='text-xl font-medium'>Tư vấn trực tuyến</h2>
            <p className='text-neutral-400 font-light'>Đội ngũ y khoa tư vấn sức khỏe và hỗ trợ đặt lịch xét nghiệm, hoặc bạn có thể đặt lịch hẹn nhanh qua Hotline 19001717</p>
            {authUser ? (
              <p className='text-blue-600 font-medium'>Chào {authUser.first_name}, bạn đã đăng nhập thành công!</p>
            ) : (
              <p className='text-red-600 font-medium'>Bạn chưa đăng nhập, vui lòng đăng nhập để sử dụng dịch vụ.</p>
            )}
          </div>
          <div className='flex-1'>
            <img className='w-[230px]' src="https://cdn.diag.vn/2025/03/1dc9c9c2-coool-1.png" alt="" />
          </div>
        </div>
        <div className='flex'>
          <div className='flex flex-col gap-2'>
            <h2 className='text-xl font-medium'>Bảo mật tuyệt đối</h2>
            <p className='text-neutral-400 font-light'>Thông tin cá nhân và kết quả được bảo vệ ở mức cao nhất</p>
            <h2 className='text-xl font-medium mt-4'>Tiết kiệm thời gian</h2>
          </div>
          <div>
            <img className='w-[230px]'
             src="https://cdn.diag.vn/2025/03/d666c217-1.png" alt="" />
          </div>
        </div>
      </div>
    </div>
  )
}

export default ExpressCheckupSection
