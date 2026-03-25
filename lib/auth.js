import API from './axios';

const login = async (credentials) => {
    try{
        await API.get('/sanctum/csrf-cookie');
        const response = await API.post('/api/login', credentials);
        return response.data;
    }catch(e){
        throw e
    }
};

const logout = async () => {
    try{
        await API.get('/sanctum/csrf-cookie');
        const response = await API.post('/api/logout');
        return response.data;
    }catch(e){
        throw e
    }
};

const getUser = async () => {
    try{
        await API.get('/sanctum/csrf-cookie');
        const response = await API.get('/api/user');
        return response.data;
    }catch(e){
        throw e
    }
  
};
export {login, logout, getUser}