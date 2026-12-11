// PUSH()

// question-01

// let color=["red","Blue","Green"]
// let a=color.push("BLack","Yellow")
// console.log(color)



// question-02

// let num=[];
// num.push(5)
// num.push(10)
// num.push(15)
// console.log(num)



// question-03

// let items=["Pen","Book",];
// items.push("Eraser","Scale")
// console.log(items)



// question-04

// In the end of the array 



// question-05

// NO, push() add new element in the arr




// 2. pop()

// question-01

// let num=[10,12,3,43,4];
// num.pop()
// num.pop()
// console.log(num)


// question-02

// let color=["Red", "Blue", "Green"];
// color.pop()
// console.log(color)



// question-03

// let num= [100, 200, 300, 400];
// num.pop()
// console.log(num)



// question-04

// it is use to remove element from the array from the end side 



// question-05

// let a=[];
// a.pop()
// console,console.log(a);

// Output:-
// give empty array





// unshift()

// question-01

// let sub=["CSS", "JavaScript"]
// sub.unshift("HTML")
// console.log(sub)




// // question-02

// let num=[20, 30];
// num.unshift(5,10);
// console.log(num)



// // question-03

// let address=[];
// address.unshift("goa");
// address.unshift("kanpur");
// console.log(address)



// question-04

// in the starting of the array



// question-05

// yes 

// explanation:-

// let num=[20, 30];
// let a=num[12,34]
// console.log(num)







// SHIFT()

// question-01


// let city = ["sdfd","svse","ffdf","fabebe"]
// city.shift()
// console.log(city)




// // question-02
// let num=[10, 20, 30, 40];
// num.shift();
// num.shift();
// console.log(num)





// question-03

// let fruits=["Apple", "Banana", "Mango"];
// let a=fruits.shift()
// console.log(a)
// console.log(typeof(a))
// console.log(fruits)



// question-04

// shift() use to remove element from the starting of the array while pop() remove the element from the ending of array.




// question-05

// shift() return:- returning element 







// 5. indexOf()

// // question-01

// let fruits=["Apple","Banana","Mango","Orange","kivi"]
// console.log(fruits.indexOf("Apple"))
// console.log(fruits.indexOf("apple"))


// question-02

// let letter=["A", "B", "C", "B", "D"]
// console.log(letter.indexOf("B"))



// // question-03

// let name=["Prince","Rama","Shayam","Mohan"]
// console.log(name.indexOf("Prince"))



// question-04

// IndexOf() return the index place of element in the Array and if that element is not present in Array than indexOf() return "-1" as a result
// 




// question-05

// it return the first element index place




// 6. LastIndexOf()

// // question-01

// let letter=["q","e","r","q","d","q","c"]
// console.log(letter.lastIndexOf("q"))




// // question-02

// let letter=["X", "Y", "Z", "Y", "X"]
// console.log(letter.lastIndexOf("Y"),letter.lastIndexOf("X"))



// // question-03

// let num=[1,3,5,6,8,0,6,43,2,2]
// console.log(num.lastIndexOf(6))




// question-04

// lastIndexOf return last index of the element having multiple time repeated 
// while indexOf return first index of the element unless having multiple time repeatation.




// question-05

// when repeatation of a element comes multiple time





// 7. includes()

// question-01

// let name=["Prince","Rama","Shayam","Mohan"]
// console.log(name.includes("Prince"))



// // question-02

// let num=[11, 22, 33, 44]
// console.log(num.includes(33),num.includes(55))




// // question-03

// let subject=["HTML","CSS","JS",".py"]
// console.log(subject.includes("HTML"),subject.includes(".bdv"))


// question-04

// includes() return ture value if and element present in array unless false if element is not present.




// question-05

// yes, includes() works the same way for both numbers and strings,




// // 8. reverse()

// question-01

// var nums = [1, 2, 3,4,5];
// nums.reverse();
// console.log(nums);


// // question-02

// let letter=["A", "B", "C", "D"]
// console.log(letter.reverse())




// // question-03

// let city=["ergtg","g4thy","rgewrw","dtb4ws"]
// console.log(city.reverse())



// question-04

// No reverse() does not create new array , it basically reverse the order of element 



// question-05








// 9. sort() – Basic Version


// // question-01

// var students = ["Arjun", "Jenil", "Mahir", "Krishna","Himanshu"];
// students.sort();
// console.log(students);



// // question-02

// let name=["Dog", "Cat", "Elephant", "Ant"];
// console.log(name.sort())



// // question-03

// let num=[40, 100, 5, 25]
// console.log(num.sort())  // result:-  [ 100, 25, 40, 5 ]




// question-04

//  sort() give an incorrect order for the numbers [40, 100, 5, 25] because it arrange the number in asice sequence.



// question-05

// YES, sort() change the original array.






//10. join()

// //  question-01

// let subject=["HTML","CSS","JS",".py"]
// console.log(subject.join(" | "))



// // question-02

// let subject=["HTML", "CSS", "JavaScript"];
// console.log(subject.join(" - "))



// // question-03

// let subject=["HTML", "CSS", "JavaScript"]
// console.log(subject.join(" / "))


// question-04

// let subject=["HTML", "CSS", "JavaScript"]
// console.log(subject.join(""))

// result:- HTMLCSSJavaScript



// question-05

// join() return a string





// // 11. concat()

// // question-01

// var arr1 = [1, 2];
// var arr2 = [3, 4];
// var result = arr1.concat(arr2);
// console.log(result); 
// // result:-  [1, 2, 3, 4]




// // question-02

// let arr1=[1,2];
// let arr2=[3,4];
// console.log(arr1.concat(arr2))



// // question-03

// let arr1=[1,2];
// let arr2=[3,4];
// let arr3=[5,6];
// console.log(arr1.concat(arr2,arr3))


// question-04

// YES concat() change the origin arrays.



// question-05

// YES 




// // 12. slice()

// // question-01

// let num=[5, 10, 15, 20, 25, 30];
// console.log(num.slice(2,5))




// // question-02

// let num=[10, 20, 30, 40, 50];
// console.log(num.slice(1,4))



// // question-03

// let num=[10, 20, 30, 40, 50,60];
// console.log(num.slice(0,3))



// question-04

// no, slice() create new array. 


// question-05

// If you leave out the second argument in slice(start), it grabs everything from start all the way to the end of the array.




// 13. splice()

// // question-01

// let name=["Jenil", "Mahir", "Arjun"]
// name.splice(1,0,"Krishna")
// console.log(name)














// 14. toString()


// // question-01

// let movies=["RRR","EEE","WWW"]
// console.log(movies.toString())



// // question-02

// let num=[1, 2, 3, 4];
// console.log(num.toString())



// // question-03

// let subject=["HTML","CSS","JS"]
// console.log(subject.toString())



// question-04

// join convert an array into string use different symbol but toString convert the array into string using coma"," only.




// question-05

// because it only allow coma"," to separate.







// // 15. fill()

// // question-01

// let num=[1,3,5,6,78,89,54,34,2,]
// console.log(num.fill(10))




// // question-02

// let num=[1,2,3,4,5];
// console.log(num.fill(0))




// // question-03

// let num=[1,2,4,45,5,6]
// console.log(num.fill("Hello"))


// question-04

// YES, fill change origin array.


// question-05

// Can fill() change only a part of the array?
// 
// Solution:- 
// 
// Yes, fill(value, start, end) can fill only part of an array by specifying optional start (inclusive) and end (exclusive) indices.


