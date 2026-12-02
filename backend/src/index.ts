import { sampleTickets, countByStatus } from "./data/sample-tickets";
import {TicketRepository} from "./repositories/ticket-repository";
import { TicketService } from "./services/ticket-service";
import express from "express";

const app = express();
app.use(express.json());

const ticketRepository = new TicketRepository();
for (const ticket of sampleTickets) {
    ticketRepository.add(ticket);
}

const ticketService = new TicketService(ticketRepository);

app.get("/tickets", (req, res) => {
    res.status(200).json(ticketRepository.getAll());
});

app.get("/tickets/:id", (req, res) => {
    const ticket = ticketRepository.findById(req.params.id);
    if (!ticket) {
        return res.status(404).json({ error: "Ticket not found" });
    }
    res.status(200).json(ticket);
});

app.post("/tickets", (req, res) => {
    const { title, description, assignee } = req.body;
    if (!title) {
        return res.status(404).json({ error: "Title is required" });
    } 
    const newTicket = {
        id: "t-" + (ticketRepository.getAll().length + 1),
        title,
        description: description || "",
        status: "To Do" as const,
        assignee: assignee || ""
    };
    ticketRepository.add(newTicket);
    res.status(200).json(newTicket);
});

app.patch("/tickets/:id/assign", (req, res) => {
    const { assignee } = req.body;
    if (!assignee) {
        return res.status(404).json({ error: "Assignee is required" });
    }
    ticketService.assign(req.params.id, assignee);
    const ticket = ticketRepository.findById(req.params.id);
    if (!ticket) {
        return res.status(404).json({ error: "Ticket not found" });
    }
    res.status(200).json(ticket)
});

app.patch("/tickets/:id/status", (req, res) => {
    const ticket = ticketService.moveToNextStatus(req.params.id);
    if (!ticket) {
        return res.status(404).json({ error: "Ticket not found" });
    }
    res.status(200).json(ticket);
});

app.listen(3000, () => console.log("Ticket API server running on port 3000"));