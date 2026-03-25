
"use client"
import { useAuth } from "@/context/AuthContext"
import Link from "next/link"

export const Navbar = () => {
    const  {user} = useAuth()
    return (
        <>
            <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top">
                <div className="container">
                    <Link className="navbar-brand text-primary" href="/">Learns</Link>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarNav">
                        <ul className="navbar-nav mx-auto">
                            <li className="nav-item">
                                <Link className="nav-link active" href="/">Home</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" href="/posts">Posts</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" href="#">Contact</Link>
                            </li>
                        </ul>
                        <div className="d-flex">
                            {
                                user ? (<Link href="/admin/dashboard" className="btn btn-outline-primary me-2">Account</Link>) : (<Link href="/login" className="btn btn-outline-primary me-2">Login</Link>)
                            }
                            
                        </div>
                    </div>
                </div>
            </nav>
            
        </>
    ) 
}