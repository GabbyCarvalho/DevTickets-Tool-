import { Link, Outlet } from "react-router-dom";

export default function RootLayout() {
    return (
        <>
        <header>
            <Link to="/" className="logo">
            <p>&lt;DevTicketsTool /&gt;</p>
            </Link>    
        <nav>
            <Link to="/">Home</Link>
            <Link to="tickets">Tickets</Link>
        </nav>
        </header>
        <div>
            <Outlet/>
        </div>
        <footer>
            This project was made with React and React Router, designed by Gabriela Carvalho.
        </footer>
        </>
    )
}