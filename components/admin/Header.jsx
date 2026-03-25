"use client";

import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

export const Header = () => {
    const { user, userLogout, loading } = useAuth();
    const router = useRouter()
    const handleLogout = async (e) => {
        e.preventDefault()
        try{
            const res = await userLogout();
            toast.success(res.message)
            router.push('/login')
        }catch(e){
            toast.error(e?.response?.data?.message)
        }
    }
    return (
        <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm border-bottom">
            <div className="container-fluid">

                {/* Sidebar Button */}
                <button className="btn btn-link">
                    <i className="bi bi-list fs-4"></i>
                </button>

                {/* Right Side */}
                <div className="d-flex ms-auto">
                    <div className="dropdown">

                        {/* Dropdown Toggle */}
                        <a
                            href="#"
                            className="d-flex align-items-center text-dark text-decoration-none dropdown-toggle"
                            id="dropdownUser1"
                            data-bs-toggle="dropdown"
                            aria-expanded="false"
                        >
                            <img
                                src="https://github.com/mdo.png"
                                alt="user"
                                width="30"
                                height="30"
                                className="rounded-circle"
                            />

                            <span className="d-none d-lg-inline ms-2 text-muted">
                                {user?.name || "User"}
                            </span>
                        </a>

                        {/* Dropdown Menu */}
                        <ul
                            className="dropdown-menu dropdown-menu-end text-small shadow"
                            aria-labelledby="dropdownUser1"
                        >
                            <li>
                                <a className="dropdown-item" href="#">
                                    Profile
                                </a>
                            </li>

                            <li>
                                <hr className="dropdown-divider" />
                            </li>

                            <li>
                                {
                                    loading ? (<a className="dropdown-item" href="#">
                                    sign out...
                                </a>) : (<a className="dropdown-item" href="#" onClick={handleLogout}>
                                    Sign out
                                </a>)
                                }
                                
                            </li>
                        </ul>

                    </div>
                </div>

            </div>
        </nav>
    );
};