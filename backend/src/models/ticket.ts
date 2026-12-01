export interface Ticket {
    id: string;
    title: string;
    description: string;
    assignee: string;
    status: "To Do" | "In Progress" | "Done";
}

const ticket1: Ticket = {
    id: "1",
    title: "Implement login feature",
    description: "Create a login page with authentication",
    assignee: "Alice",
    status: "To Do"
}

const ticket2: Ticket = {
    id: "2",
    title: "Fix bug in payment module",
    description: "Resolve the issue causing payment failures",
    assignee: "Bob",
    status: "In Progress"
}

ticket2.status = "To Do";
