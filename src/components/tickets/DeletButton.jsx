import PropTypes from "prop-types"
import useStock from "../../hooks/useStock"
import { useNavigate } from "react-router-dom"

DeleteButton.propTypes = {
    ticketId : PropTypes.number.isRequired,
    ticketName: PropTypes.string.isRequired
}

export default function DeleteButton ({ ticketId, ticketName }) {
    const { deleteTicket } = useStock()
    const navigate = useNavigate()

    const handleDetele = () => {
        if(confirm (`Are you sure you want to delete ${ticketName}? `)){
            deleteTicket(ticketId)
            navigate("/tickets")
        }
    }

    return (
        <button className="button is-danger is-small"
        onClick={handleDetele}
        >
            Delete
        </button>
    )
}