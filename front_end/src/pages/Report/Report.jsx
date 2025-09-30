import React, { useState } from "react";
import { MdGroups, MdPerson, MdBarChart, MdPercent } from "react-icons/md";
import { FaDownload } from "react-icons/fa";
import Section1 from "./Section1";
import Section2 from "./Section2";
import Section3 from "./Section3";

function Report() {

  return (
    <div className="bg-gray-100 min-h-screen pt-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <h1 className="text-2xl font-bold mb-6 text-gray-800">
          📊 Báo cáo điểm danh
        </h1>
        <Section1 />
        <Section2 />
        <Section3 />
      </div>
    </div>
  );
}

export default Report;
