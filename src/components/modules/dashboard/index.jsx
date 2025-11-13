import {message, Card, Col, Row, Empty} from "antd";
import {useContext, useEffect, useState} from "react";
import {AppContext} from "../../../context/appContext.js";
import {Link} from "react-router-dom";
import {ERROR_MSG_TYPE} from "../../../constants/dataKeys.js";
import {getAPI} from "../../../utils/apiRequest.js";
import {Column} from "@ant-design/plots";

export const Dashboard = () => {
    const {user}=useContext(AppContext);
    const [messageAPI,contextHolder]=message.useMessage();
    const [eventLatestData,setLatestEventData] = useState([]);
    const [eventData,setEventData] = useState([]);
    useEffect(() => {
        getEventData();
        getLatestEventData();
    },[])

    const getLatestEventData = async () => {
        const apiParams = {
        };
        const successFn=(res)=>{
            setLatestEventData(res.data);
        };
        const errorFn=(err)=>{
            messageAPI.open({
                    type:ERROR_MSG_TYPE,
                    content:err.response.data.detail});
        };

        getAPI("events/latest",apiParams,successFn,errorFn);
    }
    const getEventData = async () => {
        const apiParams = {
            pagination:false
        };
        const successFn=(res)=>{
            setEventData(res.data);
        };
        const errorFn=(err)=>{
            messageAPI.open({
                type:ERROR_MSG_TYPE,
                content:err.response.data.detail});
        };

        getAPI("events",apiParams,successFn,errorFn);
    }

    const config = {
        xField: 'name',
        data: eventData,
        yField: 'participants',
        stack: true,
        colorField: 'participants',
        label: {
            text: 'participants',
            textBaseline: 'bottom',
            position: 'inside',
        },
        style:{
            fill:"#4169e1"
        },
        legend: false,
    };
return (
    <div className={"dashboardContainer"}>
        {contextHolder}
        <Row gutter={10}>
            <Col span={14}>
                <Card className="profileCard" >
                    <h2 style={{margin:"0 0 5px 0"}}>
                        <span style={{color:"var(--primary)"}}>Welcome,</span><br/>{user?.user?.name || "--"}
                    </h2>
                    <h4 style={{margin:0}}>
                        <span style={{color:"var(--primary)"}}>{user?.organization_data?.organization_name || "--"}</span>
                    </h4>
                </Card>

                <div style={{marginTop:"10px"}}>
                    <Card className="myEvents" title={<span className={"cardTitle"} >Latest Events</span>}>
                        {eventLatestData.length>0?
                            eventLatestData.map((item,index)=>{
                                return (
                                    <div key={item._id} style={{padding:"15px 0",borderBottom: index===eventLatestData.length-1?"none":'1px solid lightgrey'}}>
                                        <Row>
                                            <Col span={20}>
                                                <Link to={`/events/${item._id}`} style={{color:"var(--primary)",fontWeight:500, fontSize:16}}>{item.name}</Link>
                                            </Col>
                                            <Col span={4}>
                                                <em style={{color:'grey'}}>{item.timing}</em>
                                            </Col>
                                        </Row>
                                        <span >
                                        {item.description}
                                    </span>
                                    </div>
                                )
                            })
                            :<Empty/>
                        }
                    </Card>
                </div>
            </Col>
            <Col span={10}>
                <Card className="eventCard" title={<span className={"cardTitle"}>Analytics</span>} >
                    <Column {...config} />
                </Card>
            </Col>
        </Row>
    </div>
)
}