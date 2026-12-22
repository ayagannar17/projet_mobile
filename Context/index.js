const { createContext, useState } from "react";


export const GlobalContext = createContext();

export default function GlobalProvider({ children }) {
    const[UID , setUID] = useState();

return <GlobalContext.Provider value={{UID, setUID}}>
        {children}
    </GlobalContext.Provider>
}