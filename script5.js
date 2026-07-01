// 1. Employee Salary
function yearlySalary(monthly) {
    return monthly * 12;
}
console.log("Yearly Salary : ₹" + yearlySalary(45000));

// 2. Student Pass or Fail
function checkResult(marks) {
    return marks >= 35 ? "Pass" : "Fail";
}
console.log(checkResult(72));

// 3. Food Bill
function foodBill(price, quantity) {
    return price * quantity;
}
console.log("Total Bill : ₹" + foodBill(180, 3));

// 4. Welcome Employee
function welcomeEmployee(name, dept) {
    console.log("Welcome " + name);
    console.log("Department : " + dept);
}
welcomeEmployee("Naveen", "Development");

// 5. Shopping Discount
function finalAmount(price, discount) {
    return price - discount;
}
console.log("Final Amount : ₹" + finalAmount(5000, 500));

// 6. Company Login (Callback)
function login(callback) {
    console.log("Login Successful");
    callback();
}
login(() => console.log("Loading Dashboard..."));

// 7. Food Delivery (Higher Order Function)
function deliverySteps(steps) {
    steps.forEach(step => step());
}
deliverySteps([
    () => console.log("Order Received"),
    () => console.log("Preparing Food"),
    () => console.log("Out for Delivery"),
    () => console.log("Delivered")
]);

// 8. Lucky Draw (Generator)
function* luckyDraw() {
    yield "10%";
    yield "20%";
    yield "50%";
    yield "Better Luck Next Time";
}
const draw = luckyDraw();
console.log(draw.next().value);
console.log(draw.next().value);
console.log(draw.next().value);
console.log(draw.next().value);

// 9. Employee Bonus (Currying)
function bonus(salary) {
    return function(extra) {
        console.log("Total Salary : " + (salary + extra));
    }
}
bonus(50000)(5000);

// 10. Merge Employee Details (Spread)
const employeePersonal = { name: "HARISH", age: 25 };
const employeeOffice = { dept: "Development", location: "Chennai" };
const employee = { ...employeePersonal, ...employeeOffice };
console.log(employee);

// 11. Shopping Cart (Spread)
const cart1 = ["Mobile", "Laptop"];
const cart2 = ["Headphone", "Tablet"];
const mergedCart = [...cart1, ...cart2];
console.log(mergedCart);

// 12. Student Marks (Rest)
function student(name, ...marks) {
    let total = marks.reduce((a, b) => a + b, 0);
    let avg = total / marks.length;
    console.log("Student : " + name);
    console.log("Total Marks : " + total);
    console.log("Average : " + avg);
}
student("Naveen", 90, 85, 88, 95);

// 13. Product Details (Object Destructuring)
const product = { name: "Laptop", price: 65000, brand: "Dell", stock: 20 };
const { name, price } = product;
console.log("Name : " + name);
console.log("Price : ₹" + price);

// 14. Customer Details (Array Destructuring)
const customer = [101, "HARISH", "Chennai", 8870696490];
const [id, cname, city] = customer;
console.log("ID : " + id);
console.log("Name : " + cname);
console.log("City : " + city);

// 15. Add Product (push)
let cart = ["Mobile", "Laptop"];
cart.push("Headphone");
console.log(cart);

// 16. Remove Last Product (pop)
let cart2Remove = ["Mobile", "Laptop", "Headphone"];
cart2Remove.pop();
console.log(cart2Remove);

// 17. Replace Employee (splice)
let employees = ["AKDOM", "BALA", "SANJEEV", "HARISH"];
employees.splice(2, 1, "HARISH");
console.log(employees);

// 18. Search Product (includes)
let products = ["Mouse", "Keyboard", "Monitor", "Laptop"];
console.log(products.includes("Laptop") ? "Available" : "Not Available");

// 19. Employee Ranking (sort)
let salaries = [25000, 45000, 30000, 70000];
salaries.sort((a, b) => a - b);
console.log(salaries);

// 20. Reverse Chat Messages
let messages = ["Hi", "Hello", "How are you?", "Good Morning"];
console.log(messages.reverse());
