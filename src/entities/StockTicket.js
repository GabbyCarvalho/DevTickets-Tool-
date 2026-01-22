export const PRIORITY = [
    "Low",
    "Medium",
    "High",
    "Top Priority"
]



export const CATEGORIES = [
    "Bug",
    "Misuse of the system",
    "Non-existent functionality"

]



export default class StockTicket {

    constructor ({ name, priority, category, description }) {
        this.id = Math.floor(Math.random() * 1000000)
        this.name = name
        this.priority = priority
        this.category = category
        this.description = description
        this.createdAt = new Date()
        this.updatedAt = new Date()
        this.#validate()
    }

    #validate() {
        const validName = typeof this.name === "string"
        const validPriority = PRIORITY.includes(this.priority)
        const validCategory = CATEGORIES.includes(this.category)
        const validDescription = typeof this.description === "string"
        if (! (
            validName &&
            validPriority &&
            validCategory &&
            validDescription
        )) {
            throw new Error("Invalid ticket!")
        }
    }

}