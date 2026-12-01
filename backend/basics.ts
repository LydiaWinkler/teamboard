let text = "text";
let anzahl = 5;
let isText = true;
let texts = ["text1", "text2"]

text = "text3";

let example:unknown = "text4";

if(typeof example === "string") {
    example.toUpperCase(); // No error
}