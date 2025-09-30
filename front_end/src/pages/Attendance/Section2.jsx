import React from "react";

function Section2() {
  return (
    <>
      {/* Section 2: Sidebar (Thống kê + Điểm danh gần đây + Kết quả) */}
      <div className="w-80 flex flex-col gap-4">
        {/* Thống kê */}
        <div className="bg-white rounded-lg shadow-md p-4">
          <h2 className="font-semibold mb-2">📊 Thống kê hôm nay</h2>
          <div className="flex justify-between text-gray-700 mb-2">
            <span>Đã điểm danh</span>
            <span className="font-bold text-green-600">24</span>
          </div>
          <div className="flex justify-between text-gray-700 mb-2">
            <span>Tổng sinh viên</span>
            <span className="font-bold text-blue-600">75</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-green-500 h-2 rounded-full"
              style={{ width: "32%" }}
            ></div>
          </div>
          <p className="text-sm text-gray-600 mt-1">Tỷ lệ điểm danh: 32%</p>
        </div>

        {/* Điểm danh gần đây */}
        <div className="bg-white rounded-lg shadow-md p-4">
          <h2 className="font-semibold mb-2">🔄 Điểm danh gần đây</h2>
          <div className="flex justify-center items-center text-gray-500">
            <span className="animate-spin">⏳</span> Đang tải dữ liệu...
          </div>
        </div>

        {/* Kết quả */}
        <div className="bg-green-100 border border-green-400 rounded-lg p-4 shadow-md">
          <h2 className="font-semibold text-green-700 mb-2">
            ✅ Điểm danh thành công!
          </h2>
          <p className="text-gray-800">Nguyễn Văn A (SV001) - CNTT01</p>
        </div>
      </div>
    </>
  );
}

export default Section2;
