import animate from "tailwindcss-animate";

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
   theme: {
    extend: {
      colors: {
        primary: "#F8FAFC",
        secondary: "#D9EAFD", // ví dụ: màu thứ 2
        background: "#BCCCDC", // màu nền chính
        surface: "#9AA6B2",    // màu rất nhạt
      },
    },
  },
  plugins: [animate],
};
