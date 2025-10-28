import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import LoginForm from "../../pages/AuthPage/component/Login";
import { AuthContext } from "../../../context/AuthContext";
import toast from "react-hot-toast";
import { useLocation } from "react-router-dom";

const AuthPage = () => {
  const { login, signup, authUser, setAuthUser, logout } = useContext(AuthContext);
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const [currState, setCurrState] = useState(params.get("state") || 'Login');
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirm_password, setConfirmPassword] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [gender, setGender] = useState('');
  const [birthday, setBirthday] = useState('');
  const [address, setAddress] = useState('');
  const [first_name, setFirstName] = useState('');
  const [last_name, setLastName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isSubmit, setIsSubmit] = useState(false);
  
  useEffect(() => {
  setCurrState(params.get("state") || 'Login');
  // eslint-disable-next-line
}, [location.search]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (currState === 'Signup') {
      const userData = {
        username,
        password,
        confirm_password,
        email,
        phone,
        gender,
        birthday,
        address,
        first_name,
        last_name,
      };
      try {
        const res = await signup(userData);
        console.log("Signup response:", res);
        if (res?.data?.user) {
          setAuthUser(res.data.user);
          toast.success("Đăng ký thành công");
          navigate("/");
        }
      } catch (error) {
        toast.error("Đăng ký thất bại", error.message);
        console.error('error ne', error);
      }
    }

    if (currState === 'Login') {
      const userData = { username, password };
      try {
        const res = await login(userData);
        if (res?.data?.success) {
          setAuthUser(res.data.data.user);
          toast.success("Đăng nhập thành công");
          navigate("/");
        }else{
          toast.error("Đăng nhập thất bại", res?.data?.message || "Unknown error");
          console.error('Login error:', res?.data?.message || "Unknown error");
        }
      } catch (error) {
        toast.error("Đăng nhập thất bại", error.message);
        console.error(error);
      }
    }

  };

  return (
    <div className="min-h-screen bg-sky-50 flex items-center justify-center px-4">
      <LoginForm
        username={username}
        setUsername={setUsername}
        password={password}
        setPassword={setPassword}
        confirm_password={confirm_password}
        setConfirmPassword={setConfirmPassword}
        email={email}
        setEmail={setEmail}
        phone={phone}
        setPhone={setPhone}
        gender={gender}
        setGender={setGender}
        birthday={birthday}
        setBirthday={setBirthday}
        address={address}
        setAddress={setAddress}
        first_name={first_name}
        setFirstName={setFirstName}
        last_name={last_name}
        setLastName={setLastName}
        showPassword={showPassword}
        setShowPassword={setShowPassword}
        rememberMe={rememberMe}
        setRememberMe={setRememberMe}
        onSubmit={handleSubmit}
        currState={currState}
        setCurrState={setCurrState}
        authUser={authUser}
      />
    </div>
  );
};

export default AuthPage;