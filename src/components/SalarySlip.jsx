import React from "react";
import { jsPDF } from "jspdf";

const SalarySlip = ({ employee }) => {
  const downloadSlip = () => {
    const doc = new jsPDF();

    // Title
    doc.setFontSize(18);
    doc.text("Salary Slip", 105, 20, null, null, "center");

    doc.setFontSize(12);
    doc.text(`Employee ID: ${employee.id}`, 20, 40);
    doc.text(`Name: ${employee.name}`, 20, 50);
    doc.text(`Designation: ${employee.designation}`, 20, 60);

    doc.text(`Basic: ₹${employee.basic}`, 20, 80);
    doc.text(`HRA: ₹${employee.hra}`, 20, 90);
    doc.text(`Allowances: ₹${employee.allowances}`, 20, 100);
    doc.text(`Deductions: ₹${employee.deductions}`, 20, 110);

    doc.setFontSize(14);
    doc.text(`Net Salary: ₹${employee.net}`, 20, 130);

    // Save as PDF
    doc.save(`${employee.name}_SalarySlip.pdf`);
  };

  return (
    <button
      onClick={downloadSlip}
      className="bg-red-500 text-white px-5 py-2 rounded-lg shadow-lg transition-transform transform hover:scale-105 mt-3"
    >
      Download Slip
    </button>
  );
};

export default SalarySlip;
