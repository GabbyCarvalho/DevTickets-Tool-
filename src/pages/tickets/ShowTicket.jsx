import { Link, useParams } from "react-router-dom"
import useStock from "../../hooks/useStock"
import DeleteButton from "../../components/tickets/DeletButton"

export default function ShowTicket() {

    const { getTicket } = useStock()
    const { id } = useParams()

    const ticket = getTicket(id)

    return (
        <div className="ticket">
            <h2>{ticket.name}</h2>
            <br />
            <Link to={`/tickets/${ticket.id}/update`} className="button is-small">Update</Link>
            <DeleteButton ticketId={ticket.id} ticketName={ticket.name} />
            <div className="row">
                <span>Priority: {ticket.priority}</span>
                <span>Category: {ticket.category}</span>
                <span>Description/Actions: {ticket.description}</span>
            </div>         
            <div className="row">
                <p>Registered in: {ticket.createdAt.toDateString()}</p>
                <p>Updated in: {ticket.updatedAt.toDateString()}</p>
            </div>
        </div>
        
    )
}