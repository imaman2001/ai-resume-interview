import { createContext, useState } from "react";

export const InterviewContext = createContext()


export const InterviewProvider = ( { children } ) => {
    const [loading, setLoading] = useState(false)
    const [report, setReport] = useState(null)      // for a particular report
    const [reports, setReports] = useState([])      // for multiple reports 

    return (
        <InterviewContext.Provider value={ {loading, setLoading, report, setReport, reports, setReports }}>
            { children }
        </InterviewContext.Provider>
    )
}