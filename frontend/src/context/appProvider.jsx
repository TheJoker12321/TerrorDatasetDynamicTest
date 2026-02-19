import { createContext, useState } from "react";

const AppContext = createContext()

function AppProvider({ children }) {
    const [country, setCountry] = useState("")
    const [year, setYear] = useState("")
    const [data, setData] = useState([])

    return (

        <AppContext value={{country, setCountry, year, setYear, data, setData}}>
            {children}
        </AppContext>
    )
}
export { AppProvider, AppContext}