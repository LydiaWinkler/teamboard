let text = "text";
let anzahl = 5;
let isText = true;
let texts = ["text1", "text2"]

text = "new text";

let example:unknown = "text4";
// Error: Object is of type 'unknown'.

if(typeof example === "string") {
    example.toUpperCase();  // No error
}