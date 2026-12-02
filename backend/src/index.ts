import { sampleTickets, countByStatus } from "./data/sample-tickets";
import {TicketRepository} from "./repositories/ticket-repository";
import { TicketService } from "./services/ticket-service";

console.log("TeamBoard backend starting...");
console.log(countByStatus(sampleTickets));

const ticketRepository = new TicketRepository();
for (const ticket of sampleTickets) {
    ticketRepository.add(ticket);
}

console.log(ticketRepository.findById("2") + " - " + ticketRepository.findById("2")?.status);
// Output: Ticket object with id "2"


const service: TicketService = new TicketService(ticketRepository);
const ticketId = "1";

console.log("Vorher:", ticketRepository.findById(ticketId)?.status);
service.moveToNextStatus(ticketId);
console.log("Nach 1. Aufruf:", ticketRepository.findById(ticketId)?.status);
service.moveToNextStatus(ticketId);
console.log("Nach 2. Aufruf:", ticketRepository.findById(ticketId)?.status);

