// Assignment – Objects in JavaScript


// Section 1: What Is an Object?

// question-01

// let book ={
//     title:"The side character",
//     author:"Mr. Devil",
//     page:293
// }
// console.log(book)




// // question-02

// let object={
//     name:"ceab",
//     age:12321,
//     isAlive:true,
// }
// console.log(object)




// // question-03

// const person = {
//     name: "John",                    
//     age: 25,                         
//     isStudent: true,                 
//     hobbies: ["reading", "coding"],  
//     address: {                       
//         city: "Delhi",
//         pincode: 110001
//     },
    
// };
// console.log(person)




// // question-04

// const person = {
//     name: "John",                    
//     age: 25,                         
//     isStudent: true,                 
//     hobbies: ["reading", "coding"],  
//     address: {                       
//         city: "Delhi",
//         pincode: 110001
//     },
//     greet: function() {              
//         return "Hello, " + this.name;
//     }
// };

// console.log(person);        




// // question-05

// let student={
//     profile: function(){
//         return "Hello"+" World"
//     }
// }
// console.log(student.profile())







// Section 2: Why Do We Need Objects?


// // question-01

// let name="Rahul";
// let age=20;
// let city="Delhi";


// let profile={
//     name:"Rahul",
//     age:20,
//     city:"Delhi"
// }



// // question-02


// let product={
//     name:"BWM",
//     price:"$250000",
//     availability:"ONLY FOR ME "
// }
// console.log(product)




// question-03

// An object groups related properties under a single structured entity instead of scattering loose variables across your scope, making code easier to read, pass around, and maintain. It also prevents naming collisions when you track multiple similar items (like two books or students).




// // question-04

// let student={
//     name:"Piyush",
//     age:18,
//     course:"B.Tech",
// }
// let book={
//     name:"10 year in 290 pages",
//     pages:"291",
//     author:"Mr. Devil",
// }
// console.log(student);
// console.log(book)



// question-05


// let carName="BMW";
// let AircraftEngineOrigins=" Founded in 1916 in Munich as Bayerische Motoren Werke (BMW), the company first built World War I aircraft engines before turning to motorcycles and cars.";
// let fisrtCar=1928;
// let builtQuality="Top noch"
// let popularity="On Top"

// let car={
//     name:"BMw",
//     AircraftEngineOrigins:"Founded in 1916 in Munich as Bayerische Motoren Werke (BMW), the company first built World War I aircraft engines before turning to motorcycles and cars.",
//     fisrtCar:1928,
//     builtQuality:"Top noch",
//     popularity:"On Top",
// }
// console.log(car)





// Section 3: Creating Objects


// // question-01

// let student={
//     name:"Ajude",
//     age:12,
//     marks:134,
// }
// console.log(student)






// // question-02

// let object={

// }
// let newObject={
//     name:"veab",
//     model:"beab",
//     expDate:"tqhbba"
// }
// console.log(object);
// console.log(newObject)




// // question-03

// function car(brand,model){
//     this.brand=brand;
//     this.model= model;
// }
// const car1= new car("Audie","tbadt");
// const car2= new car("etabsrt","tebah");
// console.log(car1);
// console.log(car2);





// // question-04

// function employee(name,age,experience){
//     this.name=name;
//     this.age=age;
//     this.experience=experience;
// }
// const employee1 =new employee("Nilam",23,4)
// const employee2 =new employee("Ram",24,5)
// console.log(employee1)
// console.log(employee2)





// // question-05

// function student(name,age,mark1,mark2){
//     this.name=name;
//     this.age=age;
//     this.mark1=mark1;
//     this.mark2=mark2;
// }
// const student1=new student("Ram",13,234,342);
// const student2=new student("Shyam",14,434,355);
// const student3=new student("Mohan",14,343,453);
// console.log(student1);
// console.log(student2);
// console.log(student3);







// Section 4: Accessing Object Properties


// question-01

