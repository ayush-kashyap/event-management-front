import axios from "axios";

export const getAPI= async (apiPath,apiParam,successFn,errorFn) => {
    let token = localStorage.getItem("token");
    axios.get(`http://localhost:5001/${apiPath}`,{
        params:apiParam,
        headers: {
            Authorization: token
        }
    }).then(res => {
        successFn(res.data);
    }).catch(err => {
        errorFn(err);
        if(err.status === 401 || err.status === 403){
            localStorage.removeItem("token");
        }
    })
}
export const postAPI= async (apiPath,apiParam,successFn,errorFn) => {
    let token = localStorage.getItem("token");
    axios.post(`http://localhost:5001/${apiPath}`,apiParam,{
        headers: {
            Authorization: token
        }
    }).then(res => {
        successFn(res.data);
    }).catch(err => {
        errorFn(err);
        if(err.status === 401 || err.status === 403){
            localStorage.removeItem("token");
        }
    })
}