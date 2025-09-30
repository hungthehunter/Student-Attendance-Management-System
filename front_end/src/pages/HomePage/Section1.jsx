import React from "react";

function Section1() {
  return (
    <div className="bg-slate-300 pt-[50px] px-6">
      <div className="max-w-7xl mx-auto py-10">
        {/* Title */}
        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          Chào mừng đến với Quản lý Điểm Danh Sinh Viên
        </h1>
        <p className="text-lg text-gray-700 mb-4">
          Đây là nội dung trang chủ. Vui lòng đăng ký trước khi điểm danh
        </p>

        {/* Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-xl font-semibold text-gray-800">📊 Thống kê</h2>
            <p className="text-gray-600 mt-2">
              Xem số lượng lớp học, điểm danh và tình trạng học tập của sinh
              viên.
            </p>
            <button
              className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 mt-5"
            >
              Đăng ký sinh viên
            </button>
          </div>

          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-xl font-semibold text-gray-800">
              👨‍🎓 Thông tin học sinh
            </h2>
            <p className="text-gray-600 mt-2">
              Quản lý danh sách sinh viên, thông tin cá nhân và tình trạng học
              tập.
            </p>
            <button
              className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 mt-5"
            >
              Đăng ký sinh viên
            </button>
          </div>

          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-xl font-semibold text-gray-800">
              📅 Kiểm tra điểm danh
            </h2>
            <p className="text-gray-600 mt-2">
              Theo tiến trình điểm danh của bạn.
            </p>
            <button
              className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 mt-5"
            >
              Đăng ký sinh viên
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Section1;
