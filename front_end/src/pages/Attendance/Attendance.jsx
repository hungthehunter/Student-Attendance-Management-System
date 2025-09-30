import React from "react";
import Section1 from "./Section1";
import Section2 from "./Section2";

function Attendance() {
  return (
    <>
      <div className="min-h-screen bg-gray-100 flex flex-col">
        {/* Header */}
        <header className="bg-blue-600 text-white px-6 py-3 flex justify-between items-center shadow">
          <h1 className="font-bold text-lg text-blue-500">📷 Hệ thống điểm danh khuôn mặt</h1>
          <nav className="space-x-4">
            <button className="hover:underline">Trang chủ</button>
            <button className="hover:underline">Đăng ký SV</button>
            <button className="hover:underline">Điểm danh</button>
            <button className="hover:underline">Báo cáo</button>
          </nav>
        </header>
        {/* Main Content */}
        <div className="flex flex-1 p-6 gap-6">
          <Section1 />
          <Section2 />
        </div>
      </div>
    </>
  );
}

export default Attendance;
