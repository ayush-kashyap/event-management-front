import {Layout, Menu, Flex,  message} from "antd";
import {AppHeader} from "./AppHeader.jsx";
import {useContext, useState,useEffect} from "react";
import { CalendarOutlined, UserOutlined,} from "@ant-design/icons";
import logo from "../../assets/logo.png";
import {Outlet, useNavigate} from "react-router-dom";
import {AppContext} from "../../context/appContext.js";
import axios from "axios";
import {ERROR_MSG_TYPE} from "../../constants/dataKeys.js";
import {getAPI} from "../../utils/apiRequest.js";
const {Sider} = Layout;


export const AppBase=()=>{
    const [messageAPI,contextHolder]=message.useMessage();
    const navigate = useNavigate();
    const [showSider,setShowSider]=useState(false);
    const{setUser}=useContext(AppContext);

     useEffect(()=>{
          getUserDetails();
    },[])
    const getUserDetails=  ()=>{
        const apiParams = {
            user_clone:true
        };
        const successFn=(res)=>{
            setUser(res?.data);
        };
        const errorFn=(err)=>{
            console.log(err);
            messageAPI.open({
                type:ERROR_MSG_TYPE,
                content:err.response.data.detail});
        };
        getAPI("user/user_data",apiParams,successFn,errorFn);
    }
    const changePageFromMenu=(item)=>{
         if(item.key==="dashboard"){
             navigate("")
         }else{
             navigate(`/${item.key}`)
         }

    }


    return (
        <Layout style={{ minHeight: '100vh' }}>
            {contextHolder}
            <Sider style={{background:"white"}} collapsed={showSider} onCollapse={value => setShowSider(value)}>
                <Flex direction="column" justify="center" style={{height:"60px",overflow:"hidden"}}><img className={"siderLogo"} height={showSider?"50px":"80px"} style={{paddingTop:showSider?"1rem":0}} src={logo} alt="KaryaKram"/></Flex>
                <Menu  theme="light" defaultSelectedKeys={['dashboard']} mode="inline"  defaultOpenKeys={["dashboard"]} items={[
                    {key:"dashboard", label:"Dashboard",icon:<UserOutlined/> },
                    {key:"profile", label:"Profile",icon:<UserOutlined/> },
                    {key:"events",label:"My Events",icon:<CalendarOutlined/>}
                ]} onClick={changePageFromMenu} />
            </Sider>
            <Layout>
                <AppHeader showSider={showSider} setShowSider={setShowSider}/>
                <div style={{margin:"2vh 1vw"}}><Outlet/></div>
            </Layout>
        </Layout>
    )
}