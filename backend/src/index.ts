import { sampleTickets, countByStatus } from "./data/sample-tickets";
import {TicketRepository} from "./repositories/ticket-repository";

console.log("TeamBoard backend starting...");
console.log(countByStatus(sampleTickets));

const ticketRepository = new TicketRepository();
for (const ticket of sampleTickets) {
    ticketRepository.add(ticket);
}

console.log(ticketRepository.findById("2"));
