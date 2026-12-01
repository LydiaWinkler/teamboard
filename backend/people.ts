interface Person {
    name: string;
    age: number;
    email?: string; // Optional property
}

const person1: Person = {
    name: "Alice",
    age: 30
}

const person2: Person = {
    name: "Bob",
    age: 25,
    email: "bob@example.com"
}

const person3: Person = {
    name: "Charlie",
    age: 35,
    email: "charlie@example.com"
}

function greet(person: Person): string {
    return `Hello, ${person.name}!`;
}

greet(person1); // "Hello, Alice!"
greet(person2);
