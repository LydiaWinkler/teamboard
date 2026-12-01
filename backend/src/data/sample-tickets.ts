import { Ticket } from "../models/ticket";

const ticket1: Ticket = {
    id: "1",
    title: "Step: Todo",
    description: "Hier handelt es sich um das Ticket im To-Do-Status",
    assignee: "Alice",
    status: "To Do"
}

const ticket2: Ticket = {
    id: "2",
    title: "Step: In Progress",
    description: "Hier handelt es sich um das Ticket im In-Progress-Status",
    assignee: "Bob",
    status: "In Progress"
}

const ticket3: Ticket = {
    id: "3",
    title: "Step: Done",
    description: "Hier handelt es sich um das Ticket im Done-Status",
    assignee: "Charlie",
    status: "Done"
}

const ticket4: Ticket = {
    id: "4",
    title: "Step: To Do",
    description: "Hier handelt es sich um ein weiteres Ticket im To-Do-Status",
    assignee: "David",
    status: "To Do"
}

export const sampleTickets: Ticket[] = [ticket1, ticket2, ticket3, ticket4];

export function countByStatus(tickets: Ticket[]): Record<Ticket["status"], number> {
    const counts: Record<Ticket["status"], number> = {
        "To Do": 0,
        "In Progress": 0,
        "Done": 0
    };

    for (const ticket of tickets) {
        counts[ticket.status]++;
    }

    return counts;
}