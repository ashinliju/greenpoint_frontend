import axiosInstance from "../API/axiosInstance";

export const registerApi=async(reqBody)=>{
    return await axiosInstance.post('/api/register',reqBody,{})
}

export const loginApi=async(reqBody)=>{
    return await axiosInstance.post('/api/login',reqBody,{})
}

export const googleLoginApi=async(reqBody)=>{
    return await axiosInstance.post('/api/googlelogin',reqBody,{})
}

export const addActivityApi = async (reqHeader,reqBody) => {
    return await axiosInstance.post('/api/activity',reqBody,{
        headers:reqHeader
    });
};
export const getProfileApi = async (reqHeader) => {
    return await axiosInstance.get('/api/getuser',{
        headers:reqHeader
    });
};


export const updateprofileApi = async (reqHeader,reqBody) => {
    return await axiosInstance.put('/api/updateprofile',reqBody,{
        headers:reqHeader
    });
};


export const getmyactivitiesApi = async (reqHeader) => {
    return await axiosInstance.get('/api/user/activities',{
        headers:reqHeader
    });
};


export const getLeaderBoardApi = async (reqHeader) => {
    return await axiosInstance.get('/api/user/leaderboard',{
        headers:reqHeader
    });
};


export const makePaymentApi = (activityId, reqHeader) =>
  axiosInstance.post("/api/makepayment",{ activityId },
    { headers: reqHeader }
  );


  export const deleteActivityApi = (id, reqHeader) =>{
    return   axiosInstance.delete(`/api/activity/${id}`, {
    headers: reqHeader,
  });
  }



//  admin page api's




export const getAllUserApi = async (reqHeader) => {
    return await axiosInstance.get('/api/admin/getusers',{
        headers:reqHeader
    });
};
export const getAllActivitiesApi = async (reqHeader) => {
    return await axiosInstance.get('/api/admin/getactivities',{
        headers:reqHeader
    });
};

export const reviewStatusApi = async (id,status,reqHeader) => {
    return await axiosInstance.patch(`/api/admin/${id}/reviewstatus`,
        {status},{
        headers:reqHeader
    });
};

export const getAdminDashboardStatsApi = async(reqHeader) =>{
      return await axiosInstance.get("/api/admin/dashboardstats", {
        headers: reqHeader,
  });
}

export const getCollectorsApi = (reqHeader) =>{
    return  axiosInstance.get("/api/admin/getcollectors", {
    headers: reqHeader,
  })
};




// volunter

export const getAllpickupApi = async (reqHeader) => {
    return await axiosInstance.get('/api/volunter/pickup',{
        headers:reqHeader
    });
};
export const markPickupCollectedApi = (id, reqHeader) =>
  axiosInstance.patch( `/api/volunter/pickup/${id}/collected`,{},
    { headers: reqHeader }
  );

  export const getAllhistoryApi = async (reqHeader) => {
    return await axiosInstance.get('/api/volunter/history',{
        headers:reqHeader
    });
};

export const getvolunterProfileApi = async (reqHeader) => {
    return await axiosInstance.get('/api/volunter/get',{
        headers:reqHeader
    });
};

export const volunterupdateprofileApi = async (reqHeader,reqBody) => {
    return await axiosInstance.put('/api/volunter/update',reqBody,{
        headers:reqHeader
    });
};