import React from "react";
import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";
import { Label } from "../../../components/ui/label";
import { Checkbox } from "../../../components/ui/checkbox";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";

const LoginForm = ({
  username,
  setUsername,
  password,
  setPassword,
  confirm_password,
  setConfirmPassword,
  email,
  setEmail,
  phone,
  setPhone,
  gender,
  setGender,
  birthday,
  setBirthday,
  address,
  setAddress,
  first_name,
  setFirstName,
  last_name,
  setLastName,
  showPassword,
  setShowPassword,
  rememberMe,
  setRememberMe,
  onSubmit,
  currState,
  setCurrState,
  authUser,
}) => {
  return (
    <form
      onSubmit={onSubmit}
      className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md space-y-6"
    >
      <div className="text-center">
        {currState === "Signup" ? (
          <h2 className="text-2xl font-bold text-gray-800">Đăng ký tài khoản</h2>
        ) : (
          <h2 className="text-2xl font-bold text-gray-800">Đăng nhập</h2>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="username">Tên đăng nhập</Label>
        <div className="relative">
          <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
          <Input
            id="username"
            className="pl-10"
            placeholder="Nhập tên đăng nhập"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="password">Mật khẩu</Label>
        <div className="relative">
          <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
          <Input
            id="password"
            type={showPassword ? "text" : "password"}
            className="pl-10 pr-10"
            placeholder="Nhập mật khẩu"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button
            type="button"
            className="absolute right-3 top-3 text-gray-500 hover:text-gray-700"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {currState === "Signup" && (
        <>
          <div className="space-y-2">
            <Label htmlFor="confirm_password">Xác nhận mật khẩu</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <Input
                id="confirm_password"
                type={showPassword ? "text" : "password"}
                className="pl-10 pr-10"
                placeholder="Nhập lại mật khẩu"
                value={confirm_password}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <Input
                id="email"
                type="email"
                className="pl-10"
                placeholder="Nhập email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Phone</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <Input
                id="phone"
                type="phone"
                className="pl-10"
                placeholder="Nhập số điện thoại"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="first_name">Họ</Label>
            <Input
              id="first_name"
              className="pl-10"
              placeholder="Nhập họ"
              value={first_name}
              onChange={e => setFirstName(e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="last_name">Tên</Label>
            <Input
              id="last_name"
              className="pl-10"
              placeholder="Nhập tên"
              value={last_name}
              onChange={e => setLastName(e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="gender">Giới tính</Label>
            <select
              id="gender"
              className="pl-3 py-2 border rounded w-full"
              value={gender}
              onChange={e => setGender(e.target.value)}
              required
            >
              <option value="">Chọn giới tính</option>
              <option value="male">Nam</option>
              <option value="female">Nữ</option>
              <option value="other">Khác</option>
            </select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="birthday">Ngày sinh</Label>
            <Input
              id="birthday"
              type="date"
              className="pl-10"
              value={birthday}
              onChange={e => setBirthday(e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="address">Địa chỉ</Label>
            <Input
              id="address"
              className="pl-10"
              placeholder="Nhập địa chỉ"
              value={address}
              onChange={e => setAddress(e.target.value)}
              required
            />
          </div>
        </>
      )}

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Checkbox
            id="rememberMe"
            checked={rememberMe}
            onCheckedChange={(checked) => setRememberMe(!!checked)}
          />
          <Label htmlFor="rememberMe" className="text-sm text-gray-600">
            Ghi nhớ đăng nhập
          </Label>
        </div>
        <button
          type="button"
          className="text-sm text-blue-600 hover:underline"
        >
          Quên mật khẩu?
        </button>
      </div>

      <button
        type="submit"
        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2"
      >
        {currState === "Signup" ? "Đăng ký" : "Đăng nhập"}
      </button>

      <div>
        <p className="text-sm text-gray-600">
          {currState === "Signup"
            ? "Đã có tài khoản? "
            : "Chưa có tài khoản? "}
          <button
            type="button"
            className="text-blue-600 hover:underline]"
            onClick={() => setCurrState(currState === "Signup" ? "Login" : "Signup")}
          >
            {currState === "Signup" ? "Đăng nhập" : "Đăng ký"}
          </button>
        </p>
      </div>

    </form>
  );
};

export default LoginForm;
