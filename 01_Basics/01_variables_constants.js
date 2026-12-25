//comments
// This is a single line comment
/* This is 
a multiline comment */


// constants
const this_is_a_constant = 65
//this_is_a_constant = 75 // will give error as we cant edit constants
console.log(this_is_a_constant)


// variables
var this_is_a_variable = 89
this_is_a_variable = 23 // we can edit variables
console.log(this_is_a_variable) 
 
/* But var keyword was later replaced with let
        as let allowed scope wise breakdown
         ie. age for one class is different than age for another class */

let abc = "alpha"
console.log(abc)


let IDK
console.log(IDK) // gives undefined

console.table([this_is_a_constant,this_is_a_variable,IDK,abc])