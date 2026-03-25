import Image from "next/image";
import Link from "next/link";
import UserLayout from "./layout";

export default function Home(){
    return (
        <>
           <div className="row">   
                <div className="col-lg-8">
                    
                    <div className="card mb-4 shadow border-0">
                        <Image src="https://picsum.photos/800/300?random=1" width={800} height={300}  className="card-img-top" alt="Featured Post" />
                        <div className="card-body">
                            <span className="badge bg-danger mb-2">Featured</span>
                            <h2 className="card-title">The Rise of Artificial Intelligence in Modern Web Development</h2>
                            <p className="card-text text-muted">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum at lacus congue, suscipit velit nec, ultrices diam. Sed vel semper nisl.</p>
                            <div className="d-flex justify-content-between align-items-center">
                                <div className="d-flex align-items-center">
                                    <Image src="https://i.pravatar.cc/40?img=1" width={40} height={40} className="rounded-circle me-2" alt="Author" />
                                    <small className="text-muted">Posted by <strong>John Doe</strong> on Oct 12, 2023</small>
                                </div>
                                <Link href="#" className="btn btn-primary">Read More</Link>
                            </div>
                        </div>
                    </div>

                    <div className="row">
                        <div className="col-md-6 mb-4">
                            <div className="card h-100 shadow-sm border-0">
                                <Image src="https://picsum.photos/400/250?random=2" width={400} height={250} className="card-img-top" alt="Post"/>
                                <div className="card-body">
                                    <span className="badge badge-category mb-2">Technology</span>
                                    <h5 className="card-title">Getting Started with Vue.js 3</h5>
                                    <p className="card-text small text-muted">Some quick example text to build on the card title and make up the bulk of the card's content.</p>
                                    <Link href="#" className="btn btn-link p-0">Read more &rarr;</Link>
                                </div>
                                <div className="card-footer bg-white border-0">
                                    <small className="text-muted">Last updated 3 mins ago</small>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6 mb-4">
                            <div className="card h-100 shadow-sm border-0">
                                <Image src="https://picsum.photos/400/250?random=3" width={400} height={250} className="card-img-top" alt="Post"/>
                                <div className="card-body">
                                    <span className="badge bg-success mb-2">Lifestyle</span>
                                    <h5 className="card-title">10 Habits for Productivity</h5>
                                    <p className="card-text small text-muted">Some quick example text to build on the card title and make up the bulk of the card's content.</p>
                                    <Link href="#" className="btn btn-link p-0">Read more &rarr;</Link>
                                </div>
                                <div className="card-footer bg-white border-0">
                                    <small className="text-muted">Last updated 2 days ago</small>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-6 mb-4">
                            <div className="card h-100 shadow-sm border-0">
                                <Image src="https://picsum.photos/400/250?random=4" width={400} height={250} className="card-img-top" alt="Post"/>
                                <div className="card-body">
                                    <span className="badge bg-warning text-dark mb-2">Travel</span>
                                    <h5 className="card-title">Hidden Gems of Europe</h5>
                                    <p className="card-text small text-muted">Some quick example text to build on the card title and make up the bulk of the card's content.</p>
                                    <Link href="#" className="btn btn-link p-0">Read more &rarr;</Link>
                                </div>
                                <div className="card-footer bg-white border-0">
                                    <small className="text-muted">Last updated 1 week ago</small>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6 mb-4">
                            <div className="card h-100 shadow-sm border-0">
                                <Image src="https://picsum.photos/400/250?random=5" width={400} height={250} className="card-img-top" alt="Post" />
                                <div className="card-body">
                                    <span className="badge bg-info mb-2">Design</span>
                                    <h5 className="card-title">Modern UI Trends in 2024</h5>
                                    <p className="card-text small text-muted">Some quick example text to build on the card title and make up the bulk of the card's content.</p>
                                    <Link href="#" className="btn btn-link p-0">Read more &rarr;</Link>
                                </div>
                                <div className="card-footer bg-white border-0">
                                    <small className="text-muted">Last updated 5 hours ago</small>
                                </div>
                            </div>
                        </div>
                    </div>

                    <nav aria-label="Page navigation">
                        <ul className="pagination justify-content-center">
                            <li className="page-item disabled"><a className="page-link" href="#">Previous</a></li>
                            <li className="page-item active"><a className="page-link" href="#">1</a></li>
                            <li className="page-item"><Link className="page-link" href="#">2</Link></li>
                            <li className="page-item"><Link className="page-link" href="#">3</Link></li>
                            <li className="page-item"><Link className="page-link" href="#">Next</Link></li>
                        </ul>
                    </nav>

                </div>

                <div className="col-lg-4">
                    <div className="card mb-4 shadow-sm border-0">
                        <div className="card-header bg-white">
                            <h5 className="mb-0">Search</h5>
                        </div>
                        <div className="card-body">
                            <div className="input-group">
                                <input type="text" className="form-control" placeholder="Search for..." />
                                <button className="btn btn-outline-secondary" type="button">Go!</button>
                            </div>
                        </div>
                    </div>

                    <div className="card mb-4 shadow-sm border-0">
                        <div className="card-header bg-white">
                            <h5 className="mb-0">Categories</h5>
                        </div>
                        <div className="card-body">
                            <div className="row">
                                <div className="col-lg-6">
                                    <ul className="list-unstyled mb-0">
                                        <li><Link href="#" className="text-decoration-none text-dark">Web Design</Link></li>
                                        <li><Link href="#" className="text-decoration-none text-dark">JavaScript</Link></li>
                                        <li><Link href="#" className="text-decoration-none text-dark">Tutorials</Link></li>
                                    </ul>
                                </div>
                                <div className="col-lg-6">
                                    <ul className="list-unstyled mb-0">
                                        <li><Link href="#" className="text-decoration-none text-dark">Lifestyle</Link></li>
                                        <li><Link href="#" className="text-decoration-none text-dark">Business</Link></li>
                                        <li><Link href="#" className="text-decoration-none text-dark">Inspiration</Link></li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="card mb-4 shadow-sm border-0 text-center">
                        <div className="card-body">
                            <h5 className="card-title">Newsletter</h5>
                            <p className="card-text text-muted small">Get the latest posts delivered directly to your inbox.</p>
                            <div className="input-group mb-3">
                                <input type="email" className="form-control" placeholder="Enter your email" />
                                <button className="btn btn-primary" type="button">Subscribe</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}