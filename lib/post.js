import API from "./axios"

const Posts = async () => {
    try{
        await API.get('/sanctum/csrf-cookie');
        const response = await API.get('/api/posts')
        return response.data;
    }catch(e){
        throw e
    }
}

const createPost = async (data) => {
    try{
        await API.get('/sanctum/csrf-cookie');
        const response = await API.post('/api/admin/posts',data)
        return response.data;
    }catch(e){
        throw e
    }
}

const singlePost = async (slug) => {
    try{
        await API.get('/sanctum/csrf-cookie');
        const response = await API.get(`/api/posts/${slug}`)
        return response.data;
    }catch(e){
        throw e
    }
}

const updatePost = async (id, data) => {
    try {
        const formdata = new FormData()
        formdata.append('title', data.title)
        formdata.append('content', data.content)
        if (data.image) formdata.append('image', data.image)
        formdata.append('_method', 'PUT')
        await API.get('/sanctum/csrf-cookie');
        const response = await API.post(`/api/admin/posts/${id}`, formdata)
        return response.data;
    } catch(e) {
        throw e
    }
}

const deletePost = async (id) => {
    try {
        await API.get('/sanctum/csrf-cookie');
        const response = await API.delete(`/api/admin/posts/${id}`)
        return response.data;
    } catch(e) {
        throw e
    }
}

export {Posts, createPost, singlePost, updatePost, deletePost}