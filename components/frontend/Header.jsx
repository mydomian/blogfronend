export const Header = () => {
    return (
        <>
            <header className="hero-section text-center">
                <div className="container">
                    <h1 className="display-4 fw-bold">Discover the Future</h1>
                    <p className="lead mb-4">Your daily source for technology, lifestyle, and innovation stories.</p>
                    
                    <form className="d-flex justify-content-center">
                        <div className="input-group" style={{ maxWidth: '500px' }}>
                            <input 
                                type="text" 
                                className="form-control form-control-lg" 
                                placeholder="Search articles..." 
                            />
                            <button className="btn btn-light btn-lg" type="submit">Search</button>
                        </div>
                    </form>
                </div>
            </header>
        </>
    ) 
}