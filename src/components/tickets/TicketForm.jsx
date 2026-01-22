//esse componente sera usado tanto para criar um novo ticket, quanto para atualizar os tickets já exstentes!

import PropTypes from "prop-types";
import StockTicket, {CATEGORIES , PRIORITY} from "../../entities/StockTicket";
import useStock from "../../hooks/useStock";
import { useRef, useState } from "react";

TicketForm.propTypes = {
    ticketToUpdate: PropTypes.object
}

export default function TicketForm ( { ticketToUpdate }) {
    const defaultTicket = {
        name: "",
        priority: "",
        category: "",
        description: ""
    }

    const [ticket, setTicket] = useState(ticketToUpdate ? ticketToUpdate : defaultTicket)
    const { addTicket, updateTicket } = useStock()
    const inputRef = useRef(null)

    const handleChange = (ev) => {
        setTicket((current) => ({ ...current, [ev.target.name]: ev.target.value}))
    }

    const handleSubmit = (ev) => {
        ev.preventDefault()
        try {
            if(ticketToUpdate) {
                updateTicket(ticketToUpdate.id, ticket)
                alert("Ticket updated!")
            } else {
                const validTicket = new StockTicket(ticket)
                addTicket(validTicket)
                setTicket(defaultTicket)
                alert("Ticket successfully registered!")
            }
        } catch (err) {
            console.log(err.message)
            alert("An error occurred.")
        } finally {
            inputRef.current.focus()
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <div className="row">
                <div>
                    <label htmlFor="name">Name</label>
                    <input 
                    type="text"
                    name="name"
                    id="name"
                    required
                    ref={inputRef}
                    value={ticket.name}
                    onChange={handleChange}
                     />
                </div>
                <div>
                    <label htmlFor="priority">Priority</label>
                    <select name="priority"
                     id="priority"
                     required
                     value={ticket.priority}
                     onChange={handleChange}
                     >
                        <option disabled value="">Select the level of priority...</option>
                        {PRIORITY.map((priority) => (
                        <option 
                        key={priority}
                        value={priority}
                        defaultChecked= {ticket.priority === priority}
                        >
                        {priority}
                        </option>
                        ))}
                      </select>
                </div>
                <div>
                    <label htmlFor="category">Categories</label>
                    <select name="category"
                     id="category"
                     required
                     value={ticket.category}
                     onChange={handleChange}
                     >
                        <option disabled value="">Select the category...</option>
                        {CATEGORIES.map((category) => (
                        <option 
                        key={category}
                        value={category}
                        defaultChecked= {ticket.category === category}
                        >
                        {category}
                        </option>
                        ))}
                      </select>
                </div>
            </div>
                <div className="form-control">
                    <label htmlFor="description">Description/Actions</label>
                    <textarea 
                    name="description" 
                    id="description"
                    required
                    rows={6}
                    value={ticket.description}
                    onChange={handleChange}
                    ></textarea>
                </div>
                <button className="button is-primary is-large">
                    Save
                </button>           
        </form>
    )


}
