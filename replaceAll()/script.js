let paragraph = "I think Ruth's dog is cuter than your dog!";
console.log(paragraph.replaceAll("dog", "monkey"));
let regex = /dog/gi;
console.log(paragraph.replaceAll(regex, "ferret"));