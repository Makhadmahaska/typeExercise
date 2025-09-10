function showID(id) {
    console.log("Your ID is: ".concat(id));
}
showID("MAhad");
showID(123456);
function eatFruit(eaten) {
    if (eaten === "apple" || "banana" || "orange") {
        console.log('You ate an ${eaten}');
    }
    else {
        console.log("Invalid frui");
    }
}
eatFruit("orange");
function trueOrfalse(bolean) {
    if (bolean === true) {
        console.log("pass");
    }
    else if (bolean === false) {
        console.log("fail");
    }
    else {
        console.log("Inavlid test");
    }
}
trueOrfalse(true);
    * /;
function describeBook(book) {
    console.log("The book \"".concat(book.tittle, "\" has ").concat(book.pages, " pages."));
}
var myBook = {
    tittle: "mahad",
    pages: 10000
};
describeBook(myBook);
function printTeacherInfo(teacher) {
    console.log("Name: ".concat(teacher.name));
    console.log("Subject: ".concat(teacher.subject));
    console.log("ID: ".concat(teacher.id));
    console.log("Email: ".concat(teacher.email));
}
function printCar(car) {
    console.log('the Brand is  ${Brand.car} and the year is  ${Year.car}');
}
var cars = {
    Brand: 'Mazda', Year: 2020
};
printCar(cars);
var Color;
(function (Color) {
    Color["Red"] = "red";
    Color["Green"] = "green";
    Color["Blue"] = "blue";
})(Color || (Color = {}));
function showColor(color) {
    console.log('the color is ${color}');
}
showColor(Color.Red);
var PizzaSize;
(function (PizzaSize) {
    PizzaSize["Small"] = "small";
    PizzaSize["Meduim"] = "medium";
    PizzaSize["Large"] = "large";
})(PizzaSize || (PizzaSize = {}));
function orderPizza(size) {
    console.log('your order is ready §{size.} ');
}
orderPizza(PizzaSize.Small);
/*
Exercise 3:
 Create an enum Role with values: Admin, User, Guest.
 Write a function printRole that checks the role:

Admin → "You have full access"

User → "You have limited access"

Guest → "You have guest access"

 
*/
var Role;
(function (Role) {
    Role["Admin"] = "You have full acces";
    Role["User"] = "you have limited acces";
    Role["Guest"] = "you have guest acces";
})(Role || (Role = {}));
function printRole(role) {
    console.log('§{role}');
}
printRole(Role.Admin);
