'use client'
import { useAuth } from "@/context/AuthContext";
import Link from "next/link";

export const Sidebar = () => {
    const {user} = useAuth()
    return (
        <div className="d-flex flex-column p-3 text-white bg-dark" style={{ width: "280px", height: "100vh", position: "fixed" }}>
            <Link href="/admin" className="d-flex align-items-center mb-3 mb-md-0 me-md-auto text-white text-decoration-none">
                <span className="fs-4">{user?.name ?? 'User'}</span>
            </Link>
            <hr />
            <ul className="nav nav-pills flex-column mb-auto">
                <li className="nav-item">
                    <Link href="/" className="nav-link text-white ">
                        Home
                    </Link>
                </li>
                <li className="nav-item">
                    <Link href="/admin/dashboard" className="nav-link text-white">
                        Dashboard
                    </Link>
                </li>
                <li>
                    <Link href="/admin/posts" className="nav-link text-white">
                        Posts
                    </Link>
                </li>
            </ul>
            <hr />
            <div>
                <Link href="#" className="d-flex align-items-center text-white text-decoration-none">
                    <img src="https://github.com/mdo.png" alt="" width="32" height="32" className="rounded-circle me-2" />
                    <strong>{user?.name ?? "User"}</strong>
                </Link>
            </div>
        </div>
    );
}