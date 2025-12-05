"use client";

import { useState } from "react";
import { login } from "@/lib/api";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleLogin = async () => {
    setLoading(true);
    setErrorMsg("");

    const res = await login(email, password);

    if (res.error) {
      setErrorMsg(res.error);
      setLoading(false);
      return;
    }

    // Lưu token để dùng cho cart, profile, orders,...
    localStorage.setItem("token", res.token);

    alert("Đăng nhập thành công!");

    router.push("/"); // quay về trang chủ
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold text-center mb-6">Đăng nhập</h1>

        {errorMsg && (
          <p className="text-red-500 text-center mb-4 font-medium">
            {errorMsg}
          </p>
        )}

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
            placeholder="Nhập mật khẩu..."
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        {/* LOGIN BUTTON */}
        <button
          onClick={handleLogin}
          disabled={loading}
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
        >
          {loading ? "Đang đăng nhập..." : "Đăng nhập"}
        </button>

        {/* LINK TO REGISTER */}
        <p className="mt-4 text-center">
          Chưa có tài khoản?{" "}
          <a href="/register" className="text-blue-500 underline">
            Đăng ký ngay
          </a>
        </p>
      </div>
    </div>
  );
}
