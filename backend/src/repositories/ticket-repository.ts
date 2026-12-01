import { Ticket } from "../models/ticket";

export class TicketRepository {
    private tickets: Ticket[] = [];

    add(ticket: Ticket): void {
        this.tickets.push(ticket);

    }

    findById(id: string): Ticket | undefined {
        return this.tickets.find(ticket => ticket.id === id);
    }
}
