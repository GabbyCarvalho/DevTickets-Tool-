import { useParams } from "react-router-dom";
import useStock from "../../hooks/useStock";
import TicketForm from "../../components/tickets/TicketForm";

export default function UpdateTicket() {
    const { getTicket } = useStock()
    const { id } = useParams()

    const ticket = getTicket(id)

    return (
        <>
        <h2>Update Ticket - {ticket.name}</h2>
        <TicketForm ticketToUpdate={ticket} />
        </>
    )
}