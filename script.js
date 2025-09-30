// arithametic oparetors

// addition
// console.log(5+3);
// substraction
//  console.log(5-3);
// multiplication
//  console.log(5*3);
// division
//  console.log(10/2);
//  modulus(remainder)
//  console.log(10%3);
// increment
//  let a = 5
//  console.log(a++);
//  console.log(a++);
//  console.log(a++);
// decrement
// let b = 10
// console.log(a--);
// console.log(a--);
// console.log(a--);


// 2.assignment operators

// assigns right operators
//let a = 10

// adds and assign

// console.log(a+=5);

// substract and assign
// console.log(a-=2);

// multiply and assign
// console.log(a*=10);

// division and assign
// console.log(a/=5);

// modulus and assign
// console.log(a%=3);




// 3.comparison operators


// equal to
// let a = 10
// let b = 10
// console.log(a == b);

// strict equal
// let a = 10
// let b = "10"
// console.log(a === b);

// not equal to
// let a = 20
// let b = 10
// console.log(a != b);

// strict not equal to
// let a = 10
// let b = '10'
// console.log(a !== b);

// greater than
// let a = 30
// let b = 20
// console.log(a > b);

// less than
// let a = 20
// let b = 30
// console.log(a < b);

// greater than or eaquel to
// let a = 30
// let b = 20
// console.log(a >= b);

// less than or eaquel to
// let a = 30
// let b = 40
// console.log(a <= b);



// conditional statement

// if else

// let a = 3
// if(a > 5){
    // console.log("a greater than 5");
    
// }else{
    // console.log("a is less than 5");
// }

//else if

// let a = 10
// if(a>=20 && a>40){
    // console.log("a is greater than 20");
// }else if(a>=40 && a>60){
    // console.log("a is greater than 40");
// }else if(a> 60){
    // console.log("a is too big")
// }
// else{
    // console.log("a is too small")
// }


// nested if

// let age = 19
// let license = true
// if(age>18){
    // console.log("you are eligible for drive");

    // if(license){
        // console.log("you have license");
    // }else{
   //     console.log("you need license");
    //}
// }else{console.log("you cant drive");

    // }

// let age = 20
// let membership = true
// if(age>=18){
//     if(membership){
//         console.log("ticket price 150")
//     }else{
//         console.log("ticket price 200")
//     }

// }else{
// if(membership){
//     console.log("price 50");
    
// }else{
//     console.log("price 100");
    
// }
// }

// switch case

// let day = "wednesday"

// switch (day) {
//     case "monday":
//         console.log("its monday");
//          break;

//         case "tuesday":
//         console.log("its tuesday");
//         break;

//          case "wednesday":
//         console.log("its wednesday");
//         break;


//     default:
//         console.log("not valid");
//         break;
// }


// loop

//1'
// for(let i=0;i<=10;i++)
//     console.log(i);
    
// for(let i=0;i<=10;i++){
//     if(i%2==0 ){
//         console.log("odd" ,i);
        
//     }else{
//         console.log("even" ,i);
        
//     }
    
        
// }

// 1.

// let mark = 40
// if(mark>=50){
//     console.log("pass");
    
// }else{
//     console.log("fail");
    
// }


// 2.

// let mark = 40
// if(mark>=90){
//     console.log("grade A");
// }else if(mark>=75){
//     console.log("grade B");
    
// }else if(mark>=50){
//     console.log("grade C");
    
// }else if(mark<50){
//     console.log("fail");
    
// }
    

    
// 3.

// let withdrawal = 600
// let balance = 900
// if(balance>=withdrawal){
//     if(withdrawal % 100 == 0){
//         console.log("transaction succesfull");
//     }else{
//         console.log("amount must be multiple of 100");
        
//     }
// }else{
//     console.log("insufficiant balance");
    
// }



// 4.

// let n = 5
// for(let i = 1;i<=10;i++){
//     console.log(n + "x" + i + "=" + (n * i) );
    
    
// }


//2.loop
//while

// var i = 10
//  while (i>=10){
//     console.log(i);i++;
    
//  }


//3.loop
//do

// var i = 8
//  do{
//      console.log(i);i++
    
//  }while(i<5)




//prompt

//nested for

// for (let i = 0;  i<=3; i++) {
//     console.log(i);
    
//     for (let j = 0; j<=2 ; j++) {
//         console.log("*");
        
        
//     }
    
// }


 // pyramid

//  let rows = 6;
//  for (let i = 0;  i<rows ; i++) {
//     let pattern ="";

//     for (let j = 1; j <=i ; j++) {
// pattern +="* ";

//  }
//     console.log(pattern);
    
    
//  }

// let rows = 6;
//  for (let i = rows;  i>= 1 ; i--) {
//     let pattern ="";

//     for (let j = 1; j <=i ; j++) {
// pattern +="* ";

//  }
//     console.log(pattern);
    
    
//  }


//  1.
//   let rows = 6;
//   for (let i = 0;  i<rows ; i++) {
//     let pattern ="";

//      for (let j = 1; j <=i ; j++) {
//  pattern +="* ";

//   }
//      console.log(pattern);
    
    
//   }

// 4.
// let rows = 5;
//  for (let i = rows;  i>= 1 ; i--) {
//     let pattern ="";

//     for (let j = 1; j <=i ; j++) {
//  pattern +="* ";

//   }
//     console.log(pattern);
    
    
//  }


// let rows = 7;
//  for (let i = rows;  i>= 1 ; i--) {
//     let pattern =" * * ";

//     for (let j = 1; j <=i ; j++) {
//  pattern +=" * ";

//   }
//     console.log(pattern);
    
    
//  }


// let rows = 5;
//  for (let i = 1;  i <=rows ; i++) {
//     let str ="";

//     for (let space = 1; space <= rows - i ; space++) {
//  str +=" ";
//   }
// for (let star = 1; star <= 2 * i; star++) {
//     str +=" * ";
    
// }



//     console.log(str);
    
    
//  }



//  let n = 5;
//  for (let i = 1;  i <=n ; i++) {
//     let row ="";

//     for (let j = 1; j <= i ; j++) {
//  row +="* ";
//   }

//  console.log(row);
//  }

// strings


// let str = 'Helloooo'
// console.log(str.length);

//  console.log(str.toUpperCase());
//  console.log(str.toLowerCase());
//  console.log(str.charAt(4));//charat-index value

// //  let str1 = "hello world"
//  console.log("hello world".indexOf("world"));
//  console.log("hello world".includes("world"));
//  console.log("hello".endsWith("le"));
//  console.log("i like apples".replace("mangos"));
 
//  for (let i = 0; i < str.length; i++) {
//     console.log(str[i]);
    
    
//  }

//  console.log(str.slice(1,5));
 
//  let str1 = "     javascript"
//  console.log(str1.trim());
 
 
            
 
  //reverse string
  
//   let str = 'hellooo'
//   console.log(str.split('').reverse().join(''));
//   console.log(str.repeat(5));
  

  
//pyramids
//<<< right half pyramid
// right half pyramid
// let n = 7
// let str = "";

// str = "";
// for (let i = 1; i <= n; i++) {
//     str += "* " .repeat(i)+ "\n"   
// }
// console.log("Right half pyramid:\n" + str);


//<<<left half pyramid
// let n = 7
// let str = "";

// str = "";
// for (let i = 1; i <= n; i++) {
//     str += "  " .repeat(n-i)+ " *" .repeat(i)+"\n" 
// }
// console.log("left half pyramid:\n" + str);


//<<< full pyramid
// let n = 7
// let str = "";

// str = "";
// for (let i = 1; i <= n; i++) {
//     str += " " .repeat(n-i)+ " *" .repeat(i)+"\n"  
// }
// console.log("full pyramid:\n" + str);

// <<< inverted right half pyramid
// let n = 7
// let str = "";

// str = "";
// for (let i = n; i >= 1; i--) {
//     str += "* " .repeat(i)+ "\n"   
// }
// console.log("inverted right half pyramid:\n" + str);


// <<< inverted left half pyramid
// let n = 7
// let str = "";

// str = "";
// for (let i = n; i >= 1; i--) {
//     str += "  " .repeat(n-i)+"* ".repeat(i)+ "\n"   
// }
// console.log("inverted left half pyramid:\n" + str);

//<<<inverted full pyramid

// let n = 7
// let str = "";

// str = "";
// for (let i = n; i >= 1; i--) {
//     str += " " .repeat(n - i)+ "* " .repeat(i)+"\n"   
// }
// console.log("inverted full pyramid:\n" + str);

//<<<rhombus pattern
// let n = 7
// let str = "";

// str = "";
// for (let i = 1; i <= n; i++) {
//     str += " " .repeat(n - i)+ "* " .repeat(n)+"\n"   
// }
// console.log("rhombus pyramid:\n" + str);

//<<<diamond pattern
// let n = 7
// let str = "";

// str = "";
// //upper pyramid
// for (let i = 1; i <= n; i++) {
//     str += " " .repeat(n - i)+ "* " .repeat(i)+"\n"   
// }
// //lower inverted pyramid
// for (let i = n-1; i >= 1; i--) {
//     str += " " .repeat(n - i)+ "* " .repeat(i)+"\n"   
// }
// console.log("diamond pyramid:\n" + str);




// let n = 5;
// for (let i = n; i >= 1; i--) {
//     let row = "";

//     for (let j = 1; j < = i; j++)
//         row += "*";
//     console.log(row);
    
    
// }


// array elements

// const arr = [1,4,3,7,5,6,9]

// console.log(arr.reverse());
// console.log(arr.sort());


// let array1 = [
//     {name:'A',score:30},
//     {name:'B',score:20},
//     {name:'C',score:40},
//     {name:'D',score:70},
// ]
// console.log(array1.length);



// for (let i = 0; i < array1.length; i++) {
//     console.log(array1[i]);
    
    
// }


// // push method

// array1.push({name:'E',score:50})
// console.log(array1);


// // pop method

// array1.pop()
// console.log(array1);

// // unshift

// array1.unshift({name:'f',score:40})
// console.log(array1);


// // shift
// array1.shift()
// console.log(array1);


// // slice method

// let slicedarray = array1.slice(0,2)
// console.log(slicedarray);


// // // // splice method

// array1.splice(0,2,)
// console.log("splice",array1);


// // some and every

// let info = array1.some(function (obj) {
//  if(obj.score>60) {
//     return true
//  }else{
//     return false
//  }  
// })
// console.log(info);


// const aa = ["elephant","cat","lion","tiger"]
// console.log(aa[3]);
// aa[3] = "rabbit"
// console.log(aa);

// const subject = ["Math","Science","English","History","Computer"]
// // 
// console.log(subject.reverse());
//  console.log(subject.sort());



// let student = [
//     {name:"Alice",score: 85},
//     {name:"Bob",score: 85},
//     {name:"Charlie",score: 85},
//     {name:"David",score: 85},
// ]
//  student.push({name:"eve",score:95})
// console.log(student);

// student.pop()
// console.log(student);



// student.unshift({name:'Zara',score:100})
// console.log(student);


// // shift
// student.shift()
// console.log(student);

//  let slicedarray = student.slice(0,2)
// console.log(slicedarray);

//  student.splice(2,1,{name:"max",score:88})

// console.log("splice",student);

// let info = student.every(function (obj) {
//  if(obj.score>50) {
//     return true
//  }else{
//     return false
//  }  
// })
// console.log(info);


// subject[1] = "Literature"
// console.log(subject);


// //22.loop


// student.forEach(student => {
//   console.log(`Name: ${student.name}, Score: ${student.score}`);
// }


// swaping...
//_______________

// let a = 10
// let b = 20
// let temporary = a
// a = b
// console.log(a);
// b = temporary
// console.log(b);

// let factorial = 1;

// for (let i = 1; i <= 5; i++) {
//     factorial *= i;
// }

// console.log("Factorial of 5 is:", factorial);


// let factorial = 1;

// for (let i = 1; i <= 5; i++) {
//   factorial *= i;
//   console.log(`Factorial of ${i} = ${factorial}`);
// }





const str = "our library";
const vowels = "aeiou";
let result = [];

 for (let arr of str.toLowerCase()) {
  if (vowels.includes(arr)) {
    result.push(arr);
  }
}

console.log(result); 
