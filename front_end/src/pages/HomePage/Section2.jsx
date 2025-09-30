import React from "react";

function Section2() {
  return (
    <div className="bg-slate-300">
      <div className="max-w-7xl mx-auto py-6 ">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {/* Section 2.1(Left) */}
          <div className="bg-white shadow rounded overflow-hidden">
            <h2 className="text-lg font-bold text-white py-2 px-4 bg-gradient-to-r from-cyan-600 to-blue-600 flex items-center gap-2">
              Thao tác nhanh
            </h2>

            <ul className="flex flex-col gap-4  w-full p-6">
              <li>
                <button className="w-full flex items-center gap-3 px-6 py-3 bg-blue-200 text-gray-600 font-medium rounded shadow border border-blue-300 hover:bg-blue-300 transition-all duration-200">
                  👤 Đăng ký sinh viên mới
                </button>
              </li>
              <li>
                <button className="w-full flex items-center gap-3 px-6 py-3 bg-green-100 text-green-700 font-medium rounded shadow border border-green-300 hover:bg-green-200 transition-all duration-200">
                  ▶️ Bắt đầu điểm danh ngay
                </button>
              </li>
              <li>
                <button className="w-full flex items-center gap-3 px-6 py-3 bg-yellow-100 text-yellow-700 font-medium rounded shadow border border-yellow-300 hover:bg-yellow-200 transition-all duration-200">
                  📄 Xuất báo cáo hôm nay
                </button>
              </li>
            </ul>
          </div>

          {/* Section 2.2(Right) */}
          <div className="bg-white shadow rounded overflow-hidden">
            {/* Header */}
            <h2 className="text-lg font-bold text-white py-2 px-4 bg-gradient-to-r from-cyan-600 to-blue-600 flex items-center gap-2">
              <span>🔄</span> Điểm danh gần đây
            </h2>

            {/* Loading Content */}
            <div className="flex flex-col items-center justify-center py-10">
              {/* Vòng xoay */}
              <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
              {/* Text */}
              <p className="mt-4 text-gray-600">Đang tải dữ liệu...</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Section2;
