"use client";

import Link from "next/link";
import { FaArrowAltCircleLeft } from "react-icons/fa";
import TextEditor from '@/components/admin/TextEditor'
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import {singlePost, updatePost} from "@/lib/post";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";

const PostEditComponent = () => {
    const router = useRouter()
    const params = useParams()
    const {slug} = params;
    
    const [formData, setFormData] = useState({
        id: '',
        title: '',
        content: '',
        image: null,
        image_url: null
    })
    const [error, setError] = useState(null)
    const [loading, setLoading] = useState(false)

    useEffect(()=>{
        const fatchPost = async (slug) => {
            try{
                const data = await singlePost(slug)
                setFormData({id:data.id, title:data.title,content:data.content,image_url:data.image_url})
            }catch(e){
                toast.error('Something Is Wrong To Post Fatch')
            }
        }
        fatchPost(slug)
    },[])

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        
        try{
            const response = await updatePost(formData.id,formData)
            toast.success('Post Updated Successfully')
            router.push('/admin/posts')
        }catch(e){
            setError(e?.response?.data?.errors)
            toast.error("Something Is Wrong! Try Again")
        }finally{
            setLoading(false)
        }
    }


    return (
        <>
            <div className="row">
                <div className="col-6">
                    <div className="card ">
                        <div className="card-header d-flex justify-content-between align-items-center">
                            <h3>Post Edit</h3>
                            <Link href="/admin/posts" className="btn btn-sm btn-info d-flex gap-1 align-items-center"><FaArrowAltCircleLeft />  Posts Lists</Link>
                        </div>
                        <div className="card-body">
                            <form onSubmit={handleSubmit}>
                                <div className="form-row">
                                    <div className="form-group col-md-12">
                                        <label htmlFor="title">
                                            Title <span className="text-danger">*</span>
                                            </label> 
                                        <input type="text" value={formData.title} onChange={(e)=>setFormData({...formData, title:e.target.value})} className="form-control" id="title" placeholder="Title here" />
                                        {error?.title?.[0] && (
                                            <small className="text-danger">{error.title?.[0]}</small>
                                        )}
                                    </div>
                                    
                                    <div className="form-group col-md-12 my-2">
                                        <label htmlFor="content">Content <span className="text-danger">*</span></label>
                                        {
                                            formData.content ? (
                                                <TextEditor content={formData.content} onChange={(e)=>setFormData({...formData, content:e})} />
                                            ) : (
                                                <p>Loading editor...</p>
                                            )
                                        }
                                        
                                        {
                                            error?.content?.[0] && (<small className="text-danger">{error?.content?.[0]}</small>)
                                        }
                                    </div>
                                    <div className="form-group col-md-12 my-2">
                                        <label htmlFor="image">Image</label>
                                        <br/>
                                        {
                                            formData.image_url && (<Image src={formData.image_url} width={64} height={64} alt={formData.title} unoptimized priority/>)
                                        }
                                        <input type="file" className="form-control" onChange={(e)=>setFormData({...formData, image:e.target.files[0]})} accept="image/*" id="image" placeholder="Content here" />
                                        {
                                            error?.image?.[0] && (<small className="text-danger">{error?.image?.[0]}</small>)
                                        }
                                    </div>
                                </div>
                                {loading ? (
                                    <button className="btn btn-success float-end btn-sm my-2" disabled>
                                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                                    Loading...
                                    </button>
                                ) : (
                                    <button type="submit" className="btn btn-success float-end btn-sm my-2">
                                        Update
                                    </button>
                                )}
                            </form>

                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default PostEditComponent;