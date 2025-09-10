

type IDtype = string | number;

function showID(id: IDtype){
     console.log(`Your ID is: ${id}`);

}
showID("MAhad")
showID(123456);


 

 type Fruit = "apple"| "banana" | "orange";

 function eatFruit(eaten: Fruit): void{
    if(eaten ===  "apple" || "banana" || "orange")
    {
        console.log('You ate an ${eaten}');
    }
    else{
        console.log("Invalid frui");
    }

 }
 


 eatFruit("orange");



 type boleanType = true | false;

function trueOrfalse(bolean: boleanType): void{
    if(bolean === true){
        console.log("pass");
    }
    else if(bolean === false){
        console.log("fail");
    }
    else {
        console.log("Inavlid test");
    }
 }


 trueOrfalse(true);



 


 */

 interface Book { 
    tittle: string,
    pages: number;
 }


 function describeBook(book: Book) : void {
    console.log(`The book "${book.tittle}" has ${book.pages} pages.`);
}
    

 }

 const myBook: Book = {
    tittle:  "mahad",
    pages: 10000
 }

 describeBook(myBook);


 interface Teacher{
    name: string,
    subject: string;

 }


 interface Employee{
    iD: string,
    email: string;

 }

 type SchoolTeacher = Teacher & Employee;


 function printTeacherInfo(teacher: SchoolTeacher):void{
    console.log(`Name: ${teacher.name}`);
    console.log(`Subject: ${teacher.subject}`);
    console.log(`ID: ${teacher.id}`);
    console.log(`Email: ${teacher.email}`);

 }




 interface Car {
    Brand: string,
    Year: number;

 }


 function printCar(car: Car):void {
    console.log('the Brand is  ${Brand.car} and the year is  ${Year.car}');
}


const cars:Car = {
    Brand: 'Mazda', Year: 2020
};

printCar(cars);



enum Color { 
    Red = "red", 
    Green = "green", 
    Blue = "blue"
}

function showColor(color: Color): void{
    console.log('the color is ${color}')
}


showColor(Color.Red);




 enum PizzaSize {
    Small = "small",
    Meduim = "medium",
    Large =  "large"

 }

 function orderPizza(size:PizzaSize):void{
    console.log('your order is ready §{size.} ');

 }

 orderPizza(PizzaSize.Small);



enum Role{
    Admin = "You have full acces",

    User = "you have limited acces",

    Guest = "you have guest acces"
}

function printRole(role:Role): void{
    console.log('§{role}');

}

printRole(Role.Admin);




 function wrapInArray<T>(item: T): T[]{
    return [item];
 }


const result = wrapInArray("cat");
console.log(result); 



 function firstItem<T>(item:T):T{
    return item[0];
 } 

 const firstNumber = firstItem([1, 2, 3]);
console.log(firstNumber);


/* Exercise 3: 
 Write a generic function swap<T> that takes two items and returns them in reverse order inside an array. 
 Example: swap("hello", "world") → ["world", "hello"] */


 function Swap<T>(item1: T, item2:T): T[]{
    return[item2, item1];
    


 }

 const swappedStrings = Swap("hello", "world");
console.log(swappedStrings);