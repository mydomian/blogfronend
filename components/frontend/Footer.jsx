import Link from "next/link"

export const Footer = () => {
    return (
        <>
            <footer className="py-5">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-4 mb-4">
                            <h5 className="text-white mb-3">TechPulse</h5>
                            <p className="small text-muted">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Repellendus ab nulla dolorum.</p>
                            <div className="social-icons">
                                <Link href="#" className="me-2"><i className="bi bi-facebook fs-4"></i></Link>
                                <Link href="#" className="me-2"><i className="bi bi-twitter fs-4"></i></Link>
                                <Link href="#" className="me-2"><i className="bi bi-instagram fs-4"></i></Link>
                                <Link href="#" className="me-2"><i className="bi bi-linkedin fs-4"></i></Link>
                            </div>
                        </div>
                        <div className="col-lg-4 mb-4">
                            <h5 className="text-white mb-3">Quick Links</h5>
                            <ul className="list-unstyled">
                                <li><Link href="#">Home</Link></li>
                                <li><Link href="#">About Us</Link></li>
                                <li><Link href="#">Privacy Policy</Link></li>
                                <li><Link href="#">Contact</Link></li>
                            </ul>
                        </div>
                        <div className="col-lg-4 mb-4">
                            <h5 className="text-white mb-3">Contact Info</h5>
                            <ul className="list-unstyled text-muted small">
                                <li className="mb-2"><i className="bi bi-geo-alt-fill me-2"></i> 123 Street, New York, USA</li>
                                <li className="mb-2"><i className="bi bi-envelope-fill me-2"></i> info@example.com</li>
                                <li className="mb-2"><i className="bi bi-telephone-fill me-2"></i> +1 234 567 890</li>
                            </ul>
                        </div>
                    </div>
                    <hr className="bg-secondary" />
                    <div className="row">
                        <div className="col-md-12 text-center text-muted small pt-2">
                            &copy; 2023 TechPulse Blog. All rights reserved.
                        </div>
                    </div>
                </div>
            </footer>
        </>
    ) 
}