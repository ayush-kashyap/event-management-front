import { Button, Col, Layout, Row, Typography} from "antd";
import { MenuFoldOutlined, MenuUnfoldOutlined, UserOutlined,DownOutlined} from "@ant-design/icons";
import {useContext} from "react";
import {AppContext} from "../../context/appContext.js";



const {Header} = Layout;

export const AppHeader = ({showSider,setShowSider}) => {
    const {user}=useContext(AppContext);

    return(
        <Header style={{ padding: 0, background: "#fff" }}>
           <Row align={'middle'}>
               <Col span={21} >
                   <Button
                       type="text"
                       icon={showSider?<MenuFoldOutlined/>:<MenuUnfoldOutlined /> }
                       onClick={() => setShowSider(!showSider)}
                       style={{
                           fontSize: '16px',
                           width: 64,
                           height: 64,
                       }}
                   />
                   <span style={{color:"var(--primary)", fontWeight:"bold",letterSpacing:"1px"}}>Karya Kram</span>
               </Col>
               <Col span={3}>
                   <Row align={"middle"} justify={"space-evenly"}>
                       <div style={{height:'40px',width:'40px',backgroundColor:'#4169e1', borderRadius:'100%',display:'flex',alignItems:'center',justifyContent:'center' ,color:'white',fontSize:"1.5rem"}}>
                           <UserOutlined/>
                   </div>
                       {user?.user?.name || "--"}
                       <DownOutlined/>
                   </Row>

               </Col>
           </Row>


        </Header>
    )
}