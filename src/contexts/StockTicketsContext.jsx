import { createContext, useState } from "react";
import PropTypes from "prop-types";

export const StockTicketsContext = createContext({
    tickets: [],
    addTicket: () => {},
    getTicket: () => {},
    updateTicket: () => {},
    deletTicket: () => {}
}) //cria "caixa global, que vai guardar dados e funções que podem ser compartilhados sem passar por props"

StockTicketsContextProvider.propTypes = {
    children: PropTypes.node
}
// codigo acima ˆˆˆ diz ao React "esse compnente recebe filhos"; children, tudo que vem dentro do Provider; PropTypes.node = qualquer coisa renderizável (texto, JSX, componentes)

//Esse código abaixo carrega os tickets salvos no navegador e prepara eles para uso no app.
export function StockTicketsContextProvider({ children }) {
    const [tickets, setTickets] = useState(() => {
        const storedTickets = localStorage.getItem('react-stock')
        if(!storedTickets) return []
        const tickets = JSON.parse(storedTickets)
        tickets.forEach((ticket) => {
            ticket.createdAt = new Date (ticket.createdAt)
            ticket.updatedAt = new Date (ticket.updatedAt)
            
        })
        return tickets
    })
//Codigo abaixo adiciona um novo ticket no array de tickets, e como nao temos um backend ele salva no localStorage.
    const addTicket = (ticket) => {
        setTickets(current => {
            const updatedTickets = [ ticket, ...current]
            localStorage.setItem('react-stock', JSON.stringify(updatedTickets))
            return updatedTickets
        })
    }

    const getTicket = (ticketId) => {
        return tickets.find( i => i.id === + ticketId)
    }

    const updateTicket = (ticketId, newAttributes) => {
        setTickets(current => {
            const ticketIndex = current.findIndex(i => i.id === ticketId)
            const updatedTickets = [...current]
            Object.assign(updatedTickets[ticketIndex], newAttributes, {updatedAt: new Date() })
            localStorage.setItem('react-stock', JSON.stringify(updatedTickets))
            return updatedTickets
        })
    }

    const deleteTicket = (ticketId) =>{
        setTickets(current => {
            const updatedTickets = current.filter(ticket => ticket.id !== ticketId)
            localStorage.setItem('react-stock', JSON.stringify(updatedTickets))
            return updatedTickets
        })
    }

    const stock = {
        tickets, 
        addTicket, 
        getTicket,
        updateTicket,
        deleteTicket
    }

    return (
        <StockTicketsContext.Provider value={stock}>
            { children }
        </StockTicketsContext.Provider>
    )
}