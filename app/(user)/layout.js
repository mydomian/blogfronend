import { Navbar } from "@/components/frontend/Navbar";
import { Header } from "@/components/frontend/Header";
import { Footer } from "@/components/frontend/Footer";

export default function UserLayout({ children }) {
    return (
        <>
            <Navbar />
            <Header />
            <main className="container my-5">
                {children}
            </main>
            <Footer />
        </>
    );
}