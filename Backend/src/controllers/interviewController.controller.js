// import { PDFParse } from "pdf-parse";
import generateInterviewReport from "../services/ai.service.js";
import interviewReportModel from "../model/ai.model.js";

import { PDFParse } from "pdf-parse";

async function interviewController(req, res) {
  let parser;

  try {
    if (!req.file) {
      return res.status(400).json({
        message: "Please upload your resume.",
      });
    }

    parser = new PDFParse({
      data: req.file.buffer,
    });

    const resumeContent = await parser.getText();

    const { selfDescription, jobDescription } = req.body;

    const interViewReportByAi = await generateInterviewReport({
      resume: resumeContent.text,
      selfDescription,
      jobDescription,
    });

    const interviewReport = await interviewReportModel.create({
      user: req.user.id,
      resume: resumeContent.text,
      selfDescription,
      jobDescription,
      ...interViewReportByAi,
    });

    return res.status(201).json({
      message: "Interview report generated successfully.",
      interviewReport,
    });
  } catch (error) {
    console.error("Interview report error:", error);

    return res.status(500).json({
      message: "Failed to generate interview report.",
    });
  } finally {
    if (parser) {
      await parser.destroy();
    }
  }
}
export default interviewController;
