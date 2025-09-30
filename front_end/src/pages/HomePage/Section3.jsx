import React from "react";

function Section3() {
  return (
    <div className="bg-slate-300 pt-8">
        <div className="bg-white shadow rounded overflow-hidden">
          {/* Header */}
          <h2 className="text-lg font-bold text-white py-2 px-4 bg-gradient-to-r from-cyan-600 to-blue-600 flex items-center gap-2">
            ℹ️ Trạng thái hệ thống
          </h2>
          {/* Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 text-gray-800">
            {/* Camera */}
            <div className="flex items-center gap-3">
              <span className="text-xl">📷</span>
              <div>
                <p className="font-semibold">Camera</p>
                <p className="flex items-center gap-2 text-red-600">
                  <span className="w-3 h-3 rounded-full bg-red-500"></span> Tắt
                </p>
              </div>
            </div>

            {/* Database */}
            <div className="flex items-center gap-3">
              <span className="text-xl">🗄️</span>
              <div>
                <p className="font-semibold">Database</p>
                <p className="flex items-center gap-2 text-green-600">
                  <span className="w-3 h-3 rounded-full bg-green-500"></span>{" "}
                  Hoạt động bình thường
                </p>
              </div>
            </div>

            {/* AI Recognition */}
            <div className="flex items-center gap-3">
              <span className="text-xl">🤖</span>
              <div>
                <p className="font-semibold">AI Recognition</p>
                <p className="flex items-center gap-2 text-green-600">
                  <span className="w-3 h-3 rounded-full bg-green-500"></span>{" "}
                  Sẵn sàng nhận diện
                </p>
              </div>
            </div>

            {/* Server */}
            <div className="flex items-center gap-3">
              <span className="text-xl">💻</span>
              <div>
                <p className="font-semibold">Server</p>
                <p className="flex items-center gap-2 text-green-600">
                  <span className="w-3 h-3 rounded-full bg-green-500"></span>{" "}
                  Online
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
  );
}

export default Section3;
