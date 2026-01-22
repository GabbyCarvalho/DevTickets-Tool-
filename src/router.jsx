import { createBrowserRouter } from "react-router-dom"
import RootLayout from "./pages/RootLayout"
import TicketsLayout from "./pages/tickets/Layout"
import Home from "./pages/Home"
import ListTickets from "./pages/tickets/ListTickets"
import CreateTicket from "./pages/tickets/CreateTicket"
import ShowTicket from "./pages/tickets/ShowTicket"
import UpdateTicket from "./pages/tickets/UpdateTicket"

const router = createBrowserRouter([{
    path: "/",
    element: <RootLayout />,
    children: [
        {index: true, element: <Home/>},
        {
            path: "tickets",
            element: <TicketsLayout />,
            children: [
                {index: true, element: <ListTickets /> },
                { path: "new", element: <CreateTicket />},
                { path: ":id", element: <ShowTicket />},
                { path: ":id/update", element: <UpdateTicket />}
            ]
        }
    ]
}]) 

export default router