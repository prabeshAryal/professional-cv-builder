import React, { useState, useEffect } from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

const ResumePage = () => {
    const resumeTitle = document.querySelector(".resume-page h1");
    const socialLinksTexts = document.querySelectorAll(".social-links span");
    const resumeH2s = document.querySelectorAll(".resume-page h2");

    const scaledElement = document.querySelector(".display-div");
    const oldTransform = scaledElement.style.transform;
    scaledElement.style.transform = "none";

    resumeTitle.style.paddingBottom = "20px";
    socialLinksTexts.forEach((el) => (el.style.paddingBottom = "18px"));
    resumeH2s.forEach((el) => (el.style.paddingBottom = "8px"));

    const htmlContent = document.querySelector(".html-content");

    const HTML_Width = htmlContent.offsetWidth;
    const top_left_margin = 15;
    const PDF_Width = HTML_Width + top_left_margin * 2;
    const PDF_Height = PDF_Width * 1.4142;

    html2canvas(htmlContent, { allowTaint: true }).then(function (canvas) {
      const imgData = canvas.toDataURL("image/jpeg", 1.0);
      const pdf = new jsPDF("p", "pt", [PDF_Width, PDF_Height]);
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
      pdf.addImage(
        imgData,
        "PNG",
        top_left_margin,
        top_left_margin,
        pdfWidth,
        pdfHeight
      );
      pdf.save(`${name} CV.pdf`);
    });

    resumeTitle.style.paddingBottom = "";
    socialLinksTexts.forEach((el) => (el.style.paddingBottom = ""));
    resumeH2s.forEach((el) => (el.style.paddingBottom = ""));
    scaledElement.style.transform = oldTransform;
  };

export default ResumePage;
