import  { useState} from "react";
import {AppContext} from "./appContext.js";


export const AppContextProvider =({children})=>{
    const [isLoggedIn,setIsLoggedIn] = useState(localStorage.getItem("token")!==null);
    const [user,setUser] = useState({});
    const [token,setToken] = useState(localStorage.getItem("token"));



    return(
        <AppContext.Provider value={{isLoggedIn,setIsLoggedIn,user,setUser,token,setToken}}>
        {children}
    </AppContext.Provider>
    );
}




