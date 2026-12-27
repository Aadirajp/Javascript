/* 
Types of Data:
i]  Primitive
ii] Non-Primitive
categorized based on how data is stored in memory and accessed


i) primitive - 7 types {Call by Value}
string      const name = "Aditya Rajesh Patil"
Number      const contact = 9152120508
Boolean     const valid = true
null        const mail = null
undefined   let abd;
Symbol    const id = symbol("123")
            const another_id = symbol("123")
            console.log(id === another_id)   //false
BigInt    const Bignumber = 67489856784926586n

ii] Non-Primitive-{Call by Reference}
Arrays     const heros == ["Shaktimaan","Naagraj","Doga","Batman"]
Objects    let myobj = {
            name: "Aditya",
            age: 18,
           }
Functions  const myfunction = function(){
        console.log("Hello World")
        }
*/