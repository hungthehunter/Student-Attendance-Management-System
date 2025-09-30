import React from "react";

function Section1() {
  return (
    <>
        {/* Section 1: Camera */}
        <div className="flex-1 bg-white rounded-lg shadow-md p-4">
          <h2 className="font-semibold mb-3 border-b pb-2">
            📷 Camera điểm danh
          </h2>
          <div className="flex justify-center items-center bg-black rounded-md h-72 mb-4">
            <span className="text-white">[Camera Stream]</span>
          </div>
          <div className="flex justify-center gap-4">
            <button className="bg-green-500 text-white px-4 py-2 rounded-md shadow hover:bg-green-600">
              ▶ Bắt đầu điểm danh
            </button>
            <button className="bg-red-500 text-white px-4 py-2 rounded-md shadow hover:bg-red-600">
              ⏹ Dừng điểm danh
            </button>
            <button className="bg-blue-500 text-white px-4 py-2 rounded-md shadow hover:bg-blue-600">
              🛠 Test Camera
            </button>
          </div>
        </div>

    </>
  );
}

export default Section1;
