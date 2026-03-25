import { Sidebar } from "@/components/admin/Sidebar";
import { Header } from "@/components/admin/Header";
import { Footer } from "@/components/admin/Footer";

export default function AdminLayout({ children }) {
    return (
        <div className="d-flex" style={{ minHeight: "100vh" }}>
            <Sidebar />
            <div style={{ marginLeft: "280px", width: "100%", display: "flex", flexDirection: "column" }}>
                <Header />
                <main className="flex-grow-1 p-4 bg-light">
                    {children}
                </main>
                <Footer />
            </div>
        </div>
    );
}