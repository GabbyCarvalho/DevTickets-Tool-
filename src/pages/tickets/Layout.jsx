import { Link, Outlet, useLocation } from "react-router-dom";

export default function TicketsLayout() {
    const { pathname } = useLocation()
    return (
        <main>
            <h1>List of Tickets</h1>
            <div className="tabs">
                <Link to="/tickets/new" className={pathname === "/tickets/new" ? "tab active" : "tab"}>Create New Ticket</Link>
            </div>
            <Outlet/>
        </main>
    )
}