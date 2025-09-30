import React from "react";
import { IoHomeOutline } from "react-icons/io5";
import { MdSchool, MdCheckCircle, MdAssessment } from "react-icons/md";

function Header() {
  return (
    <header className="fixed top-0 left-0 w-full h-[60px] bg-gradient-to-r from-blue-900 to-indigo-800 shadow-lg z-50">
      <div className="max-w-7xl mx-auto h-full flex justify-between items-center px-6">
        {/* Left: Logo + Program name */}
        <div className="flex items-center gap-3">
          <span className="text-3xl">🚀</span>
          <h1 className="text-lg md:text-xl font-semibold text-white">
            Hệ thống điểm danh khuôn mặt
          </h1>
        </div>

        {/* Right: Navigation */}
        <nav>
          <ul className="flex items-center gap-6 text-white font-medium">
            <li>
              <a
                href="#"
                className="flex items-center gap-2 transition hover:text-yellow-300"
              >
                <IoHomeOutline size={18} />
                <span>Trang chủ</span>
              </a>
            </li>
            <li>
              <a
                href="#"
                className="flex items-center gap-2 transition hover:text-yellow-300"
              >
                <MdSchool size={18} />
                <span>Thông tin sinh viên</span>
              </a>
            </li>
            <li>
              <a
                href="#"
                className="flex items-center gap-2 transition hover:text-yellow-300"
              >
                <MdCheckCircle size={18} />
                <span>Điểm danh</span>
              </a>
            </li>
            <li>
              <a
                href="#"
                className="flex items-center gap-2 transition hover:text-yellow-300"
              >
                <MdAssessment size={18} />
                <span>Báo cáo</span>
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
