"use client";

import { useState } from "react";
import { register } from "@/lib/api";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleRegister = async () => {
    setLoading(true);
    setErrorMsg("");

    const res = await register(name, email, password);

    if (res.error) {
      setErrorMsg(res.error);
      setLoading(false);
      return;
    }

    alert("Đăng ký thành công! Vui lòng đăng nhập.");

    router.push("/login");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold text-center mb-6">Đăng ký tài khoản</h1>

        {errorMsg && (
          <p className="text-red-500 text-center mb-4 font-medium">{errorMsg}</p>
        )}

        {/* NAME */}
        <div className="mb-4">
          <label className="block font-medium mb-1">Họ và tên</label>
          <input
            type="text"
            className="w-full border rounded-lg px-3 py-2"
            placeholder="Nhập họ tên..."
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        {/* EMAIL */}
        <div className="mb-4">
          <label className="block font-medium mb-1">Email</label>
          <input
            type="email"
            className="w-full border rounded-lg px-3 py-2"
            placeholder="Nhập email..."
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        {/* PASSWORD */}
        <div className="mb-6">
          <label className="block font-medium mb-1">Mật khẩu</label>
          <input
            type="password"
            className="w-full border rounded-lg px-3 py-2"
            placeholder="Tạo mật khẩu..."
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        {/* REGISTER BUTTON */}
        <button
          onClick={handleRegister}
          disabled={loading}
          className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition"
        >
          {loading ? "Đang tạo tài khoản..." : "Đăng ký"}
        </button>

        {/* LINK TO LOGIN */}
        <p className="mt-4 text-center">
          Đã có tài khoản?{" "}
          <a href="/login" className="text-blue-500 underline">
            Đăng nhập ngay
          </a>
        </p>
      </div>
    </div>
  );
}
