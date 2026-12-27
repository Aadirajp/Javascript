// STACK and HEAPS

// these 2 are types of memories

// stacks are used for primitive data types
//Stacks:
let useronemail = "one@gmail.com"
let usertwomail = useronemail
usertwomail = "two@gmail.com"

console.log(useronemail)
console.log(usertwomail)

//its call by value whenever its copied its value is copied
// Heap memories are used for non primitive datatypes

let userone = {
    name:"one",
    email:"one@gmail.com"
}

let usertwo = userone

usertwo.email = "two@gmail.com"

console.log(userone.email)
console.log(usertwo.email)     //email changed for both as its reference was changed


//its call by reference whenever its copied its address is copied and changes are made to its address
