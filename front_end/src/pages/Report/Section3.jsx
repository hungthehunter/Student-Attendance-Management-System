import React from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

// Đăng ký các thành phần cho Chart.js
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

function Section3() {
  // Dữ liệu mẫu cho bảng
  const tableData = [
    {
      id: 1,
      code: "SV001",
      name: "Nguyễn Văn A",
      class: "CNTT01",
      date: "15/01/2024",
      time: "08:30",
    },
    {
      id: 2,
      code: "SV002",
      name: "Trần Thị B",
      class: "CNTT02",
      date: "15/01/2024",
      time: "08:31",
    },
    {
      id: 3,
      code: "SV003",
      name: "Lê Văn C",
      class: "CNTT01",
      date: "15/01/2024",
      time: "08:35",
    },
  ];

  // Dữ liệu mẫu cho biểu đồ
  const chartData = {
    labels: ["10/01", "11/01", "12/01", "13/01", "14/01", "15/01"],
    datasets: [
      {
        label: "Số lượt điểm danh",
        data: [20, 25, 22, 30, 28, 33],
        borderColor: "rgb(37, 99, 235)", // xanh dương
        backgroundColor: "rgba(37, 99, 235, 0.5)",
        tension: 0.3, // làm mượt đường cong
        fill: true,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { display: true, position: "top" },
      title: { display: true, text: "Biểu đồ số lượt điểm danh theo ngày" },
    },
  };

  return (
    <>
      {/* Bảng dữ liệu + Biểu đồ */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        {/* Table */}
        <div className="bg-white rounded-lg shadow-md p-4">
          <h2 className="font-semibold mb-3">📋 Danh sách điểm danh</h2>
          <table className="w-full border text-sm">
            <thead>
              <tr className="bg-gray-100 text-left text-black">
                <th className="p-2 border">STT</th>
                <th className="p-2 border">Mã SV</th>
                <th className="p-2 border">Họ tên</th>
                <th className="p-2 border">Lớp</th>
                <th className="p-2 border">Ngày</th>
                <th className="p-2 border">Giờ</th>
                <th className="p-2 border">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {tableData.map((row, index) => (
                <tr key={row.id} className="hover:bg-gray-50 text-black">
                  <td className="p-2 border">{index + 1}</td>
                  <td className="p-2 border">{row.code}</td>
                  <td className="p-2 border">{row.name}</td>
                  <td className="p-2 border">{row.class}</td>
                  <td className="p-2 border">{row.date}</td>
                  <td className="p-2 border">{row.time}</td>
                  <td className="p-2 border">
                    <button className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600">
                      Xóa
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Chart */}
        <div className="bg-white rounded-lg shadow-md p-4">
          <h2 className="font-semibold mb-3">📈 Biểu đồ theo ngày</h2>
          <Line data={chartData} options={chartOptions} />
        </div>
      </div>
    </>
  );
}

export default Section3;
