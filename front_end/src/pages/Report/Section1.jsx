import React from "react";
import { useState } from "react";

function Section1() {
      const [fromDate, setFromDate] = useState("");
      const [toDate, setToDate] = useState("");
      const [classFilter, setClassFilter] = useState("all");
    
  return (
    <>
      {/* Bộ lọc */}
      <div className="bg-white p-6 rounded-lg shadow-md grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
        <div>
          <label className="block text-sm font-medium mb-1">Từ ngày</label>
          <input
            type="date"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
            className="w-full border rounded-lg p-2"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Đến ngày</label>
          <input
            type="date"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
            className="w-full border rounded-lg p-2"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Lớp</label>
          <select
            value={classFilter}
            onChange={(e) => setClassFilter(e.target.value)}
            className="w-full border rounded-lg p-2"
          >
            <option value="all">Tất cả lớp</option>
            <option value="cntt01">CNTT01</option>
            <option value="cntt02">CNTT02</option>
          </select>
        </div>
        <div className="flex gap-2">
          <button className="flex-1 bg-blue-600 text-white rounded-lg px-4 py-2 hover:bg-blue-700">
            Lọc
          </button>
          <button className="flex-1 bg-gray-500 text-white rounded-lg px-4 py-2 hover:bg-gray-600">
            Reset
          </button>
        </div>
      </div>
    </>
  );
}

export default Section1;
