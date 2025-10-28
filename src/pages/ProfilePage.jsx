import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import assets from "../assets/assets.js";
import { AuthContext } from "../../context/AuthContext";
const ProfilePage = () => {
  const { authUser, updateProfile } = useContext(AuthContext);
  const [selectedImg, setSelectedImg] = useState(null);
  const navigate = useNavigate();
  const [first_name, setFirstName] = useState(authUser?.first_name || "");
  const [last_name, setLastName] = useState(authUser?.last_name || "");
  const [email, setEmail] = useState(authUser?.email || "");
  const [phone, setPhone] = useState(authUser?.phone || "");
  const [gender, setGender] = useState(authUser?.gender || "");
  const [address, setAddress] = useState(authUser?.address || "");
  const [birthday, setBirthday] = useState(authUser?.birthday || "");
  console.log("selectedImg", selectedImg);
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedImg) {
      await updateProfile({
        first_name: first_name,
        last_name: last_name,
        email,
        phone,
        gender,
        address,
        birthday,
      });
      return;
    }
    const reader = new FileReader();
    reader.readAsDataURL(selectedImg);
    reader.onloadend = async () => {
      const base64SImage = reader.result;
      await updateProfile({
        first_name: name,
        last_name: name,
        email,
        phone,
        gender,
        avatar: base64SImage,
        address,
        birthday,
      });
    };
  };

  return (
    <div className="min-h-screen bg-white relative bg-cover bg-no-repeat flex items-center justify-center">
      <div
        className="w-5/6  max-w-2xl backdrop-blur-2xl text-gray-600 border-2 border-blue-600
      flex items-center justify-between max-sm:flex-col-reverse rounded-lg"
      >
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-5 p-10 flex-1"
        >
          <h3 className="text-lg text-blue-600">Profile details</h3>
          <label
            htmlFor="avatar"
            className="flex items-center gap-3 cursor-pointer"
          >
            <input
              onChange={(e) => setSelectedImg(e.target.files[0])}
              type="file"
              id="avatar"
              accept=".png, jpg, jpeg"
              hidden
            />
            <img
              src={
                selectedImg
                  ? URL.createObjectURL(selectedImg)
                  : assets.avatar_icon
              }
              className={`w-12 h-12 ${selectedImg && "rounded-full"}`}
              alt=""
            />
            Upload profile image
          </label>
          <div className="flex gap-2">
            <input
              onChange={(e) => setLastName(e.target.value)}
              value={last_name}
              type="text"
              required
              placeholder="Your last name"
              className="w-1/2 p-2 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-violet-500"
            />
            <input
              onChange={(e) => setFirstName(e.target.value)}
              value={first_name}
              type="text"
              required
              placeholder="Your first name"
              className="w-1/2 p-2 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-violet-500"
            />
          </div>
          <input
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            type="text"
            required
            placeholder="Your email"
            className="p-2 border
            border-gray-500 rounded-md focus:outline-none focus:ring-2
            focus:ring-violet-500"
          />{" "}
          <input
            onChange={(e) => setPhone(e.target.value)}
            value={phone}
            type="text"
            required
            placeholder="Your phone"
            className="p-2 border
            border-gray-500 rounded-md focus:outline-none focus:ring-2
            focus:ring-violet-500"
          />
          <button
            className="bg-gradient-to-r from-blue-400 to-blue-600
          text-white p-2 rounded-full text-lg cursor-pointer"
            type="submit"
          >
            Save
          </button>
        </form>

        <div className="flex-1 p-10 flex flex-col gap-6">
          <label className="block mb-2 font-medium text-gray-700">Gender</label>
          <div className="flex gap-2">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="gender"
                value="male"
                checked={gender === "male"}
                onChange={(e) => setGender(e.target.value)}
                className="accent-violet-500"
                required
              />
              Male
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="gender"
                value="female"
                checked={gender === "female"}
                onChange={(e) => setGender(e.target.value)}
                className="accent-violet-500"
              />
              Female
            </label>
          </div>
          <input
            onChange={(e) => setAddress(e.target.value)}
            value={address}
            type="text"
            required
            placeholder="Your address"
            className="p-2 border
            border-gray-500 rounded-md focus:outline-none focus:ring-2
            focus:ring-violet-500"
          />
          <input
            onChange={(e) => setBirthday(e.target.value)}
            value={birthday}
            type="date"
            required
            placeholder="Your birthday"
            className="p-2 border
            border-gray-500 rounded-md focus:outline-none focus:ring-2
            focus:ring-violet-500"
          />
        </div>
      </div>
      <button
        className=" absolute top-5 right-5 bg-gradient-to-r from-blue-400 to-blue-600
          text-white w-[80px] p-2 rounded-full text-lg cursor-pointer"
        onClick={() => navigate("/")}
      >
        Back
      </button>
    </div>
  );
};

export default ProfilePage;
