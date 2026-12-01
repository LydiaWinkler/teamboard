class Notification2 {
    constructor(protected message: string) {}

    send() : string {
        return "Notification: " + this.message;
    }
}

class EmailNotification extends Notification2 {

    constructor(message: string, private recipientEmail: string) {
        super(message);
    }

    send() : string {
        return super.send() + " to " +  this.recipientEmail;
    }
}

const notification = new Notification2("You have a new message!");
console.log(notification.send()); // Output: Notification: You have a new message!

const emailNotification = new EmailNotification("You have a new email!", "user@example.com");
console.log(emailNotification.send()); // Output: Notification: You have a new email! to user@example.com