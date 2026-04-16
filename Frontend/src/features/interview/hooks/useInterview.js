import {generateInterviewReport, generateInterviewReportById, getAllInterviewReports, generateResumePdf } from "../services/interview.api"
import { useContext, useEffect } from "react"
import { InterviewContext } from "../interview.context"
import { useParams } from "react-router"



export const useInterview = () => {

    const context = useContext(InterviewContext)
    const { interviewId } = useParams()

    if(!context){
        throw new Error("useInterview must be used within an InterviewProvider")
    }

    const {loading, setLoading, report, setReport, reports, setReports } = context

    const generateReport = async ({ jobDescription, selfDescription, resumeFile }) => {
        setLoading(true)
        let response = null
        try {
            response = await generateInterviewReport({ jobDescription, selfDescription, resumeFile })
            setReport(response.interviewReport)
        } catch (error) {
            console.log(error)
            response = null
        } finally {
            setLoading(false)
        }

        return response?.interviewReport || null
    }

    const getReportById = async (interviewId) => {
        setLoading(true)
        let response = null
        try {
            response = await generateInterviewReportById(interviewId)
            setReport(response.interviewReport)
        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }
        return response.interviewReport
    }

    const getReports = async () => {
        setLoading(true)
        let response = null
        try {
            response = await getAllInterviewReports()
            setReports(response.interviewReports)
        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }

        return response.interviewReports
    }

    const getResumePdf = async (interviewReportId) => {
        setLoading(true)
        let response = null
        try {
            response = await generateResumePdf({ interviewReportId })
            const url = window.URL.createObjectURL(new Blob([ response ], { type: "application/pdf" }))
            const link = document.createElement("a")
            link.href = url
            link.setAttribute("download", `resume_${interviewReportId}.pdf`)
            document.body.appendChild(link)
            link.click()
        }
        catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }
    }

    // const downloadReportSnapshot = () => {
    //     if (!report) return

    //     const summaryText = [
    //         `Interview Report – ${new Date().toLocaleString()}`,
    //         `Match Score: ${report.matchScore ?? 'N/A'}%`,
    //         `Total Technical Questions: ${report.technicalQuestions?.length ?? 0}`,
    //         `Total Behavioral Questions: ${report.behavioralQuestions?.length ?? 0}`,
    //         `Roadmap Days: ${report.preparationPlan?.length ?? 0}`,
    //         '',
    //         'Skill Gaps:',
    //         ...(report.skillGaps || []).map((gap, i) => `  • ${gap.skill} (${gap.severity})`),
    //         '',
    //         'Technical Questions:',
    //         ...(report.technicalQuestions || []).map((q, i) => `  Q${i + 1}. ${q.question}`),
    //         '',
    //         'Behavioral Questions:',
    //         ...(report.behavioralQuestions || []).map((q, i) => `  Q${i + 1}. ${q.question}`),
    //     ].join('\n')

    //     const blob = new Blob([summaryText], { type: 'text/plain;charset=utf-8' })
    //     const link = document.createElement('a')
    //     link.href = URL.createObjectURL(blob)
    //     link.download = `interview-report-${Date.now()}.txt`
    //     document.body.appendChild(link)
    //     link.click()
    //     document.body.removeChild(link)
    //     URL.revokeObjectURL(link.href)
    // }

    useEffect(() => {
        if (interviewId) {
            getReportById(interviewId)
        } else {
            getReports()
        }
    }, [ interviewId ])

    return {loading, report, reports, generateReport, getReportById, getReports, getResumePdf}
}