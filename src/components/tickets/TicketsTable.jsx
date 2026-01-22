import { Link } from "react-router-dom";
import useStock from "../../hooks/useStock";
import DeleteButton from "./DeletButton";

export default function TicketsTable() {
    const { tickets = [] } = useStock()

    return (
        <table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Level of Priority</th>
                    <th>Category</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                {tickets.map(ticket => (
                    <tr key={ticket.id}>
                        <td>{ticket.id}</td>
                        <td>{ticket.name}</td>
                        <td>{ticket.priority}</td>
                        <td>{ticket.category}</td>
                        <td>
                        <Link to={`/tickets/${ticket.id}`} className="button is-small">
                            See
                        </Link>
                        <Link to={`/tickets/${ticket.id}/update`} className="button is-small">
                            Update
                        </Link>
                        <DeleteButton ticketId={ticket.id} ticketName={ticket.name} />
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    )
}