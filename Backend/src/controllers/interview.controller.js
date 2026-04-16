const pdfParse = require("pdf-parse")
const {generateInterviewReport, generateReportPdf} = require("../services/ai.service")
const interviewReportModel = require("../models/interviewReport.model")


/**
 * @description generate new interview report on the basis of user self description , resume pdf and job description
*/
async function generateInterviewReportController(req, res){
    try{
        // const resumeFile = req.file

        const resumeContent = await (new pdfParse.PDFParse(Uint8Array.from(req.file.buffer))).getText()
        const {selfDescription, jobDescription} = req.body
    

        const interviewReportByAi = await generateInterviewReport({
            resume: resumeContent.text,
            selfDescription,
            jobDescription
        })
    
        const title = interviewReportByAi.title || jobDescription.split('\n')[0]?.trim() || 'Job Title';

        const interviewReport = await interviewReportModel.create({
            user: req.user.id,
            resume: resumeContent.text,     // .text --> read all the pages's content
            selfDescription,
            jobDescription,
            title,
            matchScore: interviewReportByAi.matchScore ?? 0,
            technicalQuestions: Array.isArray(interviewReportByAi.technicalQuestions) ? interviewReportByAi.technicalQuestions : [],
            behavioralQuestions: Array.isArray(interviewReportByAi.behavioralQuestions) ? interviewReportByAi.behavioralQuestions : [],
            skillGaps: Array.isArray(interviewReportByAi.skillGaps) ? interviewReportByAi.skillGaps : [],
            preparationPlan: Array.isArray(interviewReportByAi.preparationPlan) ? interviewReportByAi.preparationPlan : [],
        })

        res.status(201).json({
            message: "Interview report is generated Successfully",
            interviewReport
        })

    }  catch (error) {
        console.error('generateInterviewReportController error:', error)
        return res.status(error.statusCode || 500).json({
            message: error.message || 'Failed to generate interview report.',
        })
    }

}


/**
 * @description get interview report by interview id
*/
async function getInterviewReportByIdController(req, res){
    const { interviewId } = req.params

    const interviewReport = await interviewReportModel.findOne({
        _id: interviewId,
        user: req.user.id
    })

    if(!interviewReport){
        return res.status(404).json({
            message: "Interview report not found"
        })
    }

    res.status(200).json({
        message: "Interview report fetched successfully",
        interviewReport
    })
}

/**
 * @description get all interview reports of the logged in user
*/

async function getAllInterviewReportsController(req, res){
    const interviewReports = await interviewReportModel.find({
        user: req.user.id
    }).sort({ createdAt: -1 }).select("-resume -selfDescription -jobDescription -__v -technicalQuestions -behavioralQuestions -skillGaps -preparationPlan")      // -resume means exclude resume field from the response

    res.status(200).json({
        message: "Interview reports fetched successfully",
        interviewReports
    })
}

/**
 * @description Controller to generate resume PDF based on user self description, resume and job description.
*/
async function generateResumePdfController(req, res) {
    const { interviewReportId } = req.params

    const interviewReport = await interviewReportModel.findById(interviewReportId)

    if (!interviewReport) {
        return res.status(404).json({
            message: "Interview report not found."
        })
    }

    const { resume, jobDescription, selfDescription } = interviewReport

    const pdfBuffer = await generateResumePdf({ resume, jobDescription, selfDescription })

    res.set({
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename=resume_${interviewReportId}.pdf`
    })

    res.send(pdfBuffer)
}


module.exports = { generateInterviewReportController, getInterviewReportByIdController, getAllInterviewReportsController, generateResumePdfController }