import {Flex, Row, Card, message, Col, Table} from "antd";
import {useEffect, useState} from "react";
import {ERROR_MSG_TYPE} from "../../../constants/dataKeys.js";
import {getAPI} from "../../../utils/apiRequest.js";
import {Link} from "react-router-dom";

export const MyEventsPage = () => {
    const [messageAPI,contextHolder]=message.useMessage();
    const [eventData,setEventData] = useState([]);
    const [loading,setLoading] = useState(false);
    useEffect(() => {
        getEventData();
    },[])

    const getEventData = async () => {
        setLoading(true);
        const apiParams = {
            pagination:false
        };
        const successFn=(res)=>{
            setEventData(res.data);
            console.log(res.data);
            setLoading(false);
        };
        const errorFn=(err)=>{
            console.log(err);
            messageAPI.open({
                type:ERROR_MSG_TYPE,
                content:err.response.data.detail});
            setLoading(false);
        };

        getAPI("events",apiParams,successFn,errorFn);
    }

    const columns = [
        {
            title: "S. no",
            render: (item,record,index) => index+1
        },
        {
            title: "Event Name",
            dataIndex: "name",
            key: "name",
            render: (item,record) => <Link to={`/events/${record._id}`} style={{color:"var(--primary)"}}>{item}</Link>
        },
        {
            title: "Event Description",
            dataIndex: "description",
            key: "description",
        },
        {
            title: "Created on",
            dataIndex: "timing",
            key: "timing",
        },
        {
            title: "Participants",
            dataIndex: "participants",
            key: "participants",
        },
    ]

    return (
      <>
          {contextHolder}

          <Table columns={columns} dataSource={eventData} loading={loading}  />

          {/*{.map((item)=>{*/}
          {/*    return(*/}
          {/*        <Card title={<Row >*/}
          {/*            <Col style={{color: "var(--primary)", fontWeight: 500, fontSize: 16}} span={20}>*/}
          {/*                {item.name || "--"}*/}
          {/*            </Col>*/}
          {/*            <Col style={{color: "grey", fontStyle:"italic", fontSize: 14}} span={4}>*/}
          {/*                {item.timing }*/}
          {/*            </Col>*/}
          {/*        </Row>}>*/}
          {/*            {item.description ||"--"}*/}
          {/*            <br/>*/}
          {/*            <span style={{fontWeight:"bold"}}>Participants : </span>{item.participants}*/}
          {/*    </Card*/}
          {/*    >)*/}
          {/*})}*/}

      </>
    );
}