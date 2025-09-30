import React from "react";
import { FaCamera, FaRegCalendarAlt } from "react-icons/fa";
import { FaCode } from "react-icons/fa6";

function Footer() {
  return (
    <div className="bg-gray-100 pt-2">
    <footer className="bg-[#1E3A5F] text-white py-4 px-6 flex flex-col md:flex-row items-center justify-between mt-[15px]">
      {/* Left */}
      <div className="flex items-center gap-2">
        <FaCamera className="text-lg" />
        <div>
          <h2 className="font-semibold">Hệ thống điểm danh khuôn mặt</h2>
          <p className="text-sm text-gray-300">
            Giải pháp điểm danh thông minh sử dụng công nghệ nhận diện khuôn mặt
          </p>
        </div>
      </div>

      {/* Middle */}
      <div className="mt-3 md:mt-0 flex items-center gap-2">
        <FaCode className="text-lg" />
        <span>Phát triển bởi hungthehunter</span>
      </div>

      {/* Right */}
      <div className="mt-3 md:mt-0 flex items-center gap-2">
        <FaRegCalendarAlt className="text-lg" />
        <span>© 2025 - Tất cả quyền được bảo lưu</span>
      </div>
    </footer>
    </div>
  );
}

export default Footer;
