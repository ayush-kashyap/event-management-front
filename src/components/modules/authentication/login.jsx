import {Spin, Col, Form, Input, Row, Card, Button, message} from "antd";
import logo from "../../../assets/logo.png";
import {useState,useContext} from "react";
import axios from "axios";
import {SUCCESS_MSG_TYPE,ERROR_MSG_TYPE} from "../../../constants/dataKeys.js";
import {useNavigate} from "react-router-dom";
import {AppContext} from "../../../context/appContext.js";


export const LoginForm = () => {
    const [messageAPI,contextHolder]=message.useMessage();
    const navigate = useNavigate();
    const[loading, setLoading] = useState(false);
    const {setIsLoggedIn,setToken} = useContext(AppContext);
    const logIn = async (values)=>{
        var apiParam={
            ...values
        }
        setLoading(true);

        await axios.post("http://localhost:5001/auth/login",apiParam).then(res=>{
            if(res?.data?.status){
                setLoading(false);
                messageAPI.open({
                    type:SUCCESS_MSG_TYPE,
                    content:res?.data?.detail
                });
                localStorage.setItem("token","Bearer "+res?.data?.data?.access,);
                setToken("Bearer "+res?.data?.data?.access)
                setIsLoggedIn(true);
                navigate("/");
            }

        }).catch((err)=>{
            setLoading(false);
            messageAPI.open({
                type:ERROR_MSG_TYPE,
                content:err.response?.data?.detail
            });
        })



    };
    return (
       <>
           {contextHolder}
           <Row align={'middle'} style={{height:'100vh'}} justify={'space-evenly'}>
               <Col xs={24} lg={10} style={{height:'100%',display:'flex',flexDirection:"column",justifyContent:'space-evenly', textAlign:"center"}} >
                   <div>
                       <img src={logo} style={{height:"40vh"}} alt="" />
                       <h4 >
                           One stop solution for all your event management needs!
                       </h4>
                   </div>
                   <em>Version : DEV</em>


               </Col>
               <Col xs={24} lg={10}>

                   <Spin spinning={loading}>
                       <Card

                       >
                           <h2>Login to <span style={{color:"var(--primary)"}}>Karya</span> <span style={{color:"var(--secondary)"}}>Kram</span></h2>
                           <Form
                               layout={"vertical"}
                               onFinish={logIn}
                           >

                               <Form.Item label={"Email"}
                                          rules={[{required:true,message:"Email is required"}]}
                                          name={'email'}>
                                   <Input/>
                               </Form.Item>

                               <Form.Item label={"Password"} rules={[
                                   {required: true, message:'Password is required'},
                               ]} name={'password'}>
                                   <Input.Password />
                               </Form.Item>
                               <Form.Item >
                                   <Button loading={loading} type={"primary"} htmlType={"submit"}>Log In</Button>
                               </Form.Item>
                           </Form>
                       </Card>
                   </Spin>
               </Col>
           </Row>
       </>
    )
}