import { Link } from "react-router-dom"
import useStock from "../hooks/useStock"

export default function Home () {
    const { tickets } = useStock()

    const inventoryTotal = tickets.length

    const today = new Date()
    const limitDate = new Date()
    limitDate.setDate(limitDate.getDate() -10)
    const recentTickets = tickets.filter((ticket) => ticket.createdAt >= limitDate && ticket.createdAt <= today)
    const recentTotal = recentTickets.length

    const topPriority = tickets.filter(ticket => ticket.priority === "Top Priority")
    const totalTopPriority = topPriority.length

   return (
  <main>
    <h1>Dashboard - Tickets</h1>

    {/* Cards do dashboard */}
    <div className="row">
      <div className="dashboard-card">
        <p>Total Tickets</p>
        <span>{inventoryTotal}</span>
      </div>

      <div className="dashboard-card">
        <p>Recent Tickets</p>
        <span>{recentTotal}</span>
      </div>

      <div className="dashboard-card">
        <p>Total Top Priority Tickets</p>
        <span>{totalTopPriority}</span>
      </div>

    </div>

    <div className="row">
     <table className="recent-table">
  <thead>
    <tr>
      <th>Name</th>
      <th>Priority</th>
      <th></th>
    </tr>
  </thead>
  <tbody>
    {recentTickets.map(ticket => (
      <tr key={ticket.id}>
        <td>{ticket.name}</td>
        <td>{ticket.priority}</td>
        <td>
          <Link
            to={`/tickets/${ticket.id}`}
            className="button is-small"
          >
            See Details
          </Link>
        </td>
      </tr>
    ))}
  </tbody>
</table>
    </div>
  </main>
)

}