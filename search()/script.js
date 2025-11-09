let paragraph = "I think Ruth's dog is cuter than your dog!";
let regex = /[^\w\s']/g;
console.log(paragraph.search(regex));
console.log(paragraph[paragraph.search(regex)]);