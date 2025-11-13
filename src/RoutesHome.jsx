import {useContext} from "react";
import {Route, Routes, Navigate, useNavigate} from "react-router-dom";
import {AppBase} from "./components/base/AppBase.jsx";
import RouteContext from "./RoutesContext.jsx";
import {Button,Result} from "antd";
import {SignupForm} from "./components/modules/authentication/signup.jsx";
import {LoginForm} from "./components/modules/authentication/login.jsx";
import {Dashboard} from "./components/modules/dashboard";
import {AppContext} from "./context/appContext.js";
import {MyEventsPage} from "./components/modules/event/index.jsx";

export const RoutesHome=(props) =>{
    const navigate = useNavigate();
    const {isLoggedIn} = useContext(AppContext);

    const protectComponent=(component,content)=>{
        if(isLoggedIn){
            return component;
        }else{
            return <Navigate to={content}  />;
        }
    }
    const blockLoginPage=(component)=>{
        if(!isLoggedIn){
            return component;
        }else{
            return <Navigate to={"/"}  />;
        }
    }
    return (
        <RouteContext.Provider value={props}>
            <Routes >
                <Route path={'/'} element={protectComponent(<AppBase/>,"/login")} >
                    <Route index element={<Dashboard/>}></Route>
                    <Route path={"events"} element={<MyEventsPage/>}></Route>

                </Route>
                <Route path={'/signup'} element={blockLoginPage(<SignupForm/>)}/>
                <Route path={'/login'} element={blockLoginPage(<LoginForm/>)}/>
                <Route path={"*"} element={<Result
                    status="404"
                    title="404"
                    subTitle="It seems that you have clicked a broken link!"
                    extra={<Button type="primary" onClick={()=>{
                        navigate("/");
                    }}>Back Home</Button>}
                />
                }/>

            </Routes>
        </RouteContext.Provider>
    );
}