import React from "react";
import { MdGroups, MdPerson, MdBarChart, MdPercent } from "react-icons/md";
import { FaDownload } from "react-icons/fa";
function Section2() {
     const handleExport = () => {
        alert("Export báo cáo thành công!");
        // chỗ này bạn có thể gọi API backend để export file PDF/Excel
      };
  return (
    <>
      {/* Thống kê */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-6">
        <div className="bg-blue-600 text-white p-6 rounded-lg flex flex-col items-center">
          <MdGroups size={28} />
          <p className="text-2xl font-bold mt-2">234</p>
          <span>Tổng lượt điểm danh</span>
        </div>
        <div className="bg-green-600 text-white p-6 rounded-lg flex flex-col items-center">
          <MdPerson size={28} />
          <p className="text-2xl font-bold mt-2">67</p>
          <span>Sinh viên tham gia</span>
        </div>
        <div className="bg-yellow-500 text-white p-6 rounded-lg flex flex-col items-center">
          <MdBarChart size={28} />
          <p className="text-2xl font-bold mt-2">33</p>
          <span>TB mỗi ngày</span>
        </div>
        <div className="bg-cyan-600 text-white p-6 rounded-lg flex flex-col items-center">
          <MdPercent size={28} />
          <p className="text-2xl font-bold mt-2">78%</p>
          <span>Tỷ lệ điểm danh</span>
        </div>
      </div>

      {/* Xuất báo cáo */}
      <div className="flex justify-between items-center mt-8">
        <button
          onClick={handleExport}
          className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
        >
          <FaDownload />
          Xuất báo cáo
        </button>
        <div className="flex gap-3">
          <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600">
            Danh sách sinh viên
          </button>
          <button className="bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600">
            Tóm tắt theo lớp
          </button>
        </div>
      </div>
    </>
  );
}

export default Section2;
