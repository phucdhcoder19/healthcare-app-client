import * as Yup from 'yup';

const bookingSchema = Yup.object({
  fullName: Yup.string().required('Vui lòng nhập họ tên'),
  email: Yup.string().email('Email không hợp lệ').required('Vui lòng nhập email'),
  service: Yup.string().required('Vui lòng chọn dịch vụ'),
  note: Yup.string()
});

export default bookingSchema;
