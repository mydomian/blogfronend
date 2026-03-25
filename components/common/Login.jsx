"use client";

import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "react-toastify";


export default function LoginPage() {
    const [formData, setFormData] = useState({ email: "", password: "" });
    const {loading, user, userLogin, error} = useAuth()
    const router = useRouter()
    const handleSubmit = async (e) => {
        e.preventDefault();
        try{
            const res = await userLogin(formData)
            if(res.token){
                router.push('/admin/dashboard')
                toast.success("Login successfully")
            }
        }catch(e){
            toast.error("Login Failed!")
        }
    };

    return (
        <>
            <div 
                className="d-flex justify-content-center align-items-center" 
                style={{ 
                    minHeight: "100vh", 
                    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" 
                }}
            >
                <div className="container" style={{ maxWidth: "400px" }}>
                    <div className="card shadow-lg border-0 rounded-lg">
                        <div className="card-header bg-white text-center py-4 border-0">
                            <h3 className="fw-bold text-primary mb-0">Learns</h3>
                            <p className="text-muted small mt-2 mb-0">Sign in to your account</p>
                        </div>
                        
                        <div className="card-body p-4">
                            <form onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label htmlFor="email" className="form-label text-muted small">Email address</label>
                                    <input 
                                        type="email" 
                                        className="form-control form-control-lg" 
                                        id="email" 
                                        placeholder="name@example.com"
                                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                                    />
                                {
                                    error?.email[0] && (<small className="text-danger">{error?.email[0]}</small>)
                                }
                                </div>

                                {/* Password Input */}
                                <div className="mb-3">
                                    <label htmlFor="password" className="form-label text-muted small">Password</label>
                                    <input 
                                        type="password" 
                                        className="form-control form-control-lg" 
                                        id="password" 
                                        placeholder="********"
                                        onChange={(e) => setFormData({...formData, password: e.target.value})}
                                    />
                                    {
                                    error?.password[0] && (<small className="text-danger">{error?.password[0]}</small>)
                                    }
                                </div>

                                {/* Submit Button */}
                                <div className="d-grid">
                                {loading ? (
                                    <button className="btn btn-primary btn-lg" disabled>
                                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                                    Loading...
                                    </button>
                                ) : (
                                    <button type="submit" className="btn btn-primary btn-lg">
                                    Login
                                    </button>
                                )}
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </>
        
    );
}