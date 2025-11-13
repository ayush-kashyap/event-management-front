import {Typography,InputNumber,Spin, Col, Form, Input, Row, Card, Button,Space} from "antd";
import signupImg from "../../../assets/signup.svg";
import {useState} from "react";
import {Link} from "react-router-dom";

export const SignupForm = () => {
    const[loading, setLoading] = useState(false);
    const signUp = ()=>{
        setLoading(true);

    };
    return (
        <Row align={'middle'} style={{height:'100vh'}} justify={'space-evenly'}>
            <Col xs={24} lg={10} style={{height:'100%',display:'flex',flexDirection:"column",justifyContent:'space-evenly', textAlign:"center"}} >
<div>
    <img src={signupImg} style={{height:"40vh",width:"100%"}} alt="" />
    <h1 style={{ color:"#4169e1"}}>Event Management System</h1>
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
                        <h2>Signup to <span style={{color:"#4169e1"}}>Event management</span></h2>
                        <Form
                            layout={"vertical"}
                            onFinish={signUp}
                        >
                            <Form.Item label={"Name"} rules={[
                                {required: true, message:'Name is required'},
                            ]} name={'name'}>
                                <Input />
                            </Form.Item>
                            <Form.Item label={"Email"}
                                       rules={[{required:true,message:"Email is required"}]}
                                       name={'email'}>
                                <Input/>
                            </Form.Item>
                            <Form.Item label={"Contact Number"} rules={[
                                {required: true, message:'Contact number is required'},
                            ]} name={'contact'}>
                                <Input />
                            </Form.Item>
                            <Form.Item label={"Password"} rules={[
                                {required: true, message:'Password is required'},
                            ]} name={'password'}>
                                <Input.Password />
                            </Form.Item>
                            <Form.Item >
                                <Button type={"primary"} htmlType={"submit"}>Sign Up</Button>
                            </Form.Item>
                        </Form>
                        <span> Already have an account? <Link to={"/login"}> Login</Link></span>
                    </Card>
                </Spin>
            </Col>
        </Row>
    )
}