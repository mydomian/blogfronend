import AdminLayout from "../layout";

export const metadata = {
  title: 'Dashboard',
  description: 'Admin Dashboard'
};

export default function AdminDashboard() {
    return (
        <>
        <h1 className="h2 mb-4">Dashboard Overview</h1>
            
            <div className="row mb-4">
                <div className="col-xl-3 col-md-6 mb-4">
                    <div className="card border-left-primary shadow h-100 py-2">
                        <div className="card-body">
                            <div className="row no-gutters align-items-center">
                                <div className="col mr-2">
                                    <div className="text-xs font-weight-bold text-primary text-uppercase mb-1">
                                        Total Users
                                    </div>
                                    <div className="h5 mb-0 font-weight-bold text-gray-800">1,245</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="col-xl-3 col-md-6 mb-4">
                    <div className="card border-left-success shadow h-100 py-2">
                        <div className="card-body">
                            <div className="row no-gutters align-items-center">
                                <div className="col mr-2">
                                    <div className="text-xs font-weight-bold text-success text-uppercase mb-1">
                                        Total Posts
                                    </div>
                                    <div className="h5 mb-0 font-weight-bold text-gray-800">85</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="row">
                <div className="col-lg-6">
                    <div className="card shadow mb-4">
                        <div className="card-header py-3">
                            <h6 className="m-0 font-weight-bold text-primary">Recent Activity</h6>
                        </div>
                        <div className="card-body">
                            <p>This is where your dashboard content goes.</p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}