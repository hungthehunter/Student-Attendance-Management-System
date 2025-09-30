import React, { useState } from "react";
import { MdPhone, MdImage, MdEmail, MdPerson, MdSchool } from "react-icons/md";

function Section1() {
  const [openCamera, setOpenCamera] = useState(false);

  return (
    <div className="bg-gray-100 pt-[50px] px-6">
      <div className="max-w-5xl mx-auto py-10">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          {/* Header */}
          <h1 className="text-2xl font-bold text-white bg-blue-600 px-4 py-3 rounded-t-lg -mt-8 -mx-8 mb-8 flex items-center gap-2">
            + Đăng ký sinh viên mới
          </h1>

          <form className="grid grid-cols-2 gap-8">
            {/* Mã sinh viên */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                <MdPerson size={18} className="text-blue-600" />
                Mã sinh viên *
              </label>
              <input
                type="text"
                placeholder="SV0001"
                className="bg-white p-3 border border-gray-300 rounded-lg shadow-sm 
                           focus:outline-none focus:ring-2 focus:ring-blue-500 
                           focus:border-blue-500 text-black"
              />
              <small className="text-gray-500 text-sm">
                Mã sinh viên duy nhất, từ 3–20 ký tự
              </small>
            </div>

            {/* Ảnh khuôn mặt */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                <MdImage size={18} className="text-blue-600" />
                Ảnh khuôn mặt *
              </label>
              <div className="flex gap-3">
                <input
                  type="file"
                  className="flex-1 bg-white p-3 border border-gray-300 rounded-lg shadow-sm 
                             focus:outline-none focus:ring-2 focus:ring-blue-500 
                             focus:border-blue-500 text-black file:mr-4 file:py-2 file:px-4 
                             file:rounded-md file:border-0 file:bg-blue-600 
                             file:text-white hover:file:bg-blue-700"
                />
                <button
                  type="button"
                  onClick={() => setOpenCamera(true)}
                  className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 whitespace-nowrap"
                >
                  📸 Mở Camera
                </button>
              </div>
              <small className="text-gray-500 text-sm">
                Chọn ảnh rõ nét, chỉ có 1 khuôn mặt (JPG, PNG, BMP, tối đa 16MB)
              </small>
            </div>

            {/* Họ và tên */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                <MdPerson size={18} className="text-blue-600" />
                Họ và tên *
              </label>
              <input
                type="text"
                placeholder="Nhập họ tên đầy đủ"
                className="bg-white p-3 border border-gray-300 rounded-lg shadow-sm 
                           focus:outline-none focus:ring-2 focus:ring-blue-500 
                           focus:border-blue-500 text-black"
              />
              <small className="text-gray-500 text-sm">
                Họ tên đầy đủ của sinh viên
              </small>
            </div>

            {/* Lớp */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                <MdSchool size={18} className="text-blue-600" />
                Lớp *
              </label>
              <input
                type="text"
                placeholder="Ví dụ: CNTT01"
                className="bg-white p-3 border border-gray-300 rounded-lg shadow-sm 
                           focus:outline-none focus:ring-2 focus:ring-blue-500 
                           focus:border-blue-500 text-black"
              />
              <small className="text-gray-500 text-sm">Tên lớp của sinh viên</small>
            </div>
          </form>

          {/* Hướng dẫn */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-8">
            <h2 className="font-semibold text-blue-800 mb-2 flex items-center gap-2">
              📷 Hướng dẫn chụp ảnh tốt:
            </h2>
            <ul className="list-disc pl-6 text-gray-700 text-sm space-y-1">
              <li>Ánh sáng đầy đủ, mặt không bị che khuất</li>
              <li>Nhìn thẳng vào camera, biểu cảm tự nhiên</li>
              <li>Không đeo kính đen, khẩu trang</li>
              <li>Chỉ có 1 người trong ảnh</li>
              <li>Độ phân giải tối thiểu 300x300 pixel</li>
            </ul>
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-4 mt-8">
            <button
              type="reset"
              className="bg-gray-500 text-white px-6 py-2 rounded-lg hover:bg-gray-600"
            >
              Làm mới
            </button>
            <button
              type="submit"
              className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700"
            >
              Đăng ký sinh viên
            </button>
          </div>
        </div>

        {/* Popup Camera */}
        {openCamera && (
          <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-60 z-50">
            <div className="bg-white rounded-lg shadow-lg w-full max-w-lg overflow-hidden">
              {/* Header */}
              <div className="bg-blue-600 text-white px-4 py-2 flex justify-between items-center">
                <h2 className="font-semibold">Chụp ảnh khuôn mặt</h2>
                <button
                  className="text-white hover:text-gray-200"
                  onClick={() => setOpenCamera(false)}
                >
                  ✕
                </button>
              </div>

              {/* Camera Preview */}
              <div className="bg-gray-200 h-64 flex items-center justify-center">
                <span className="text-gray-500">Camera Preview</span>
              </div>

              {/* Actions */}
              <div className="flex justify-end gap-3 p-4">
                <button
                  className="bg-gray-400 text-white px-4 py-2 rounded-lg hover:bg-gray-500"
                  onClick={() => setOpenCamera(false)}
                >
                  Đóng
                </button>
                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                  Chụp ảnh
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Section1;
