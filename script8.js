//example-1
let employees = [
    {id:1,name:"Rahul",salary:25000},
    {id:2,name:"Kavin",salary:50000},
    {id:3,name:"John",salary:75000}
];
let salaryAbove = employees.filter(employee =>employee.salary>40000);
console.log("Employees with salary above 40000");
console.log(salaryAbove);
let firstEmployee = employees.find(employee =>employee.salary>60000);
console.log("First Employee with salary above 60000");
console.log(firstEmployee);
let totalExpense = employees.reduce(
(total,emp) =>total + emp.salary,
0
);
console.log("Total company salary expense : ");
console.log(totalExpense);
let employeeName = employees.map(employee => employee.name);
console.log("Employee Names : ");
console.log(employeeName);
//example-2
function checkAdmission(student){
    if(student.age >=18 && student.percentage>=60){
        return `${student.name} is Elgible for Admission`;
    }else{
        return `${student.name} is Not Elgible for Admission`;
    }
}
let student = {
    name : "Niteesh",
    age : 21,
    percentage : 75
}
console.log(checkAdmission(student));
//example-3
let carts = [
    {product:"Shoes",price:2000,qty:2},
    {product:"Watch",price:1500,qty:1},
    {product:"Bag",price:1000,qty:3}
];
let totalBill = carts.reduce(
    (total,item)=> total + item.price*item.qty,
    0
);
const expensiveProduct = carts.reduce((max, item) =>
  item.price > max.price ? item : max
);

console.log("Most Expensive Product:", expensiveProduct);
let productNames = carts.map(item=>item.product);
console.log("Product Names : "+productNames);
//example-4
let trafficLight = "red";
switch(trafficLight){
    case "red":
        console.log("STOP");
        console.log("Fine Amount : 1000");
        break;
    case "yellow":
        console.log("READY / SLOW DOWN");
        console.log("Fine Amount : 500");
        break;
    case "green":
        console.log("GO");
        console.log("No Fine");
        break;
    default:
        console.log("Invalid");
        break;
    
}
//example-5
let students =[
    {name:"A",mark:95},
    {name:"B",mark:45},
    {name:"C",mark:80},
    {name:"D",mark:30}
];
let studentResult = students.filter(student =>student.mark>=50);
console.log("Passed Students : ");
console.log(studentResult);
let studentRes = students.filter(student =>student.mark<50);
console.log("Failed Students : ");
console.log(studentRes);
let gradeList = students.map(student =>{
    let grade;
    if(student.mark>=90){
        grade = "A+";
    }else if(student.mark>=75){
        grade = "A";
    }else if(student.mark>=50){
        grade = "B";
    }else{
        grade = "F";
    }
    return{
        name : student.name,
        mark : student.mark,
        grade : grade
    
    }
});
console.log("Grade List");
console.log(gradeList);
//example-6
function placeOrder(customerName,...items){
    console.log("Customer Name : "+customerName);
    console.log("Oredered Irems : "+items);
    console.log("Items Count : "+items.length);
}
placeOrder("Niteesh","Pizza","Pasta","Burger","Milkshake")
//example-7
let balance = 10000
function deposit(amount){
    balance +=amount;
    return balance;

}
function withdraw(amount){
    balance -=amount;
    return balance;
}
function checkBalance(amount){
    return balance;
}
console.log("Deposit : "+deposit(5000));
console.log("Withdraw : "+withdraw(8000));
console.log("Check Balance : "+checkBalance());
//example-8
let seatsBooked = ["A1","B1","C1"];
function bookSeat(seatNo){
    if(seatsBooked.includes(seatNo)){
    console.log(seatNo + " is already booked");
    }else{
        console.log(seatNo + " booked successfully");
    }
}
function checkAvailability(seatNo){
    if(seatsBooked.includes(seatNo)){
        console.log(seatNo + " is not available.");
    }else{
        console.log(seatNo + " is available");
    }
}
function printBookedSeats(seatNo){
    console.log("Booked Seats : ");
    for(let i=0;i<seatsBooked.length;i++){
        console.log(seatsBooked[i]);
    }

}
checkAvailability("A1");
checkAvailability("A2");
bookSeat("C1");
bookSeat("C2");
printBookedSeats();
//example-9
function loginValidation(username,password,email){
    if(username.includes(" ")){
        return "Username should not contain spaces";
    }

    if(password.length<8){
        return "Password must have atleast 8 characters";
    }
    if (!email.includes("@")) {
    return "Invalid Email";
    }

    return "Login validation Successfull";
}
console.log(loginValidation("niteesh123","niteesh2005","raj@gmail.com"));
//example-10
fetch("https://fakestoreapi.com/products")
.then(response =>response.json())
.then(products =>{
    console.log("Product Titles : ");
    products.forEach(product =>{
        console.log(product.title);
    });
    let expensiveProducts = products.filter(product =>product.price>1000);
    console.log("Products Above 1000 : ");
    console.log(expensiveProducts);
    console.log("Total Products : "+products.length);
})
.catch(error =>{
    console.log("Error occured"+error);
});
//example-11
let dob = prompt("Enter DOB (YYYY-MM-DD)");
let birthDate = new Date(dob);
let weekDays = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
console.log("Day : "+birthDate.getDate());
console.log("Month : "+birthDate.getMonth()+1);
console.log("Year : "+birthDate.getFullYear());
console.log("WeekDay : "+birthDate.getDay());
//example-12
let plan = prompt("Enter plan (Mobile/Basic/StandardPremium)");
let benifit = "Mobile"
    ?"Watch on 1 Device"
    :plan==="basic"
    ? "Watch on 1 Device in HD"
    : plan === "Standard"
    ? "Watch on 2 Devices in Full HD"
    : plan === "Premium"
    ? "Watch on 4 Devices in Ultra HD"
    : "Invalid Plan";
console.log("plan : "+plan);
console.log("Benifit : "+benifit)
//example-13
let patients =[
    {patientId : 1,patienName : "Rahul",condition : "Stable"},
    {patientId : 2,patienName : "Ajay",condition : "Critical"},
    {patientId : 3,patienName : "Vishal",condition : "Critical"},
    {patientId : 4,patienName : "Ravi",condition : "Stable"}
];
let criticalPatients = patients.filter(patient =>patient.condition ==="Critical");
let findPatient = patients.find(patient =>patient.patientId === 3);
let countPatient = patients.length;
console.log("Critical Patients : ",criticalPatients);
console.log("Patient Found : ",findPatient);
console.log("Total Patients : ",countPatient);
//example-14
let stock1 = [
    { id: 1, product: "Laptop", price: 50000 },
  { id: 2, product: "Mouse", price: 500 }
];

let stock2 = [
  { id: 3, product: "Keyboard", price: 1500 },
  { id: 4, product: "Monitor", price: 10000 }
];
let stock3 = [...stock1,...stock2];
console.log("Merged Inventory : ",stock3);
let {id,product,price}=stock3[0];
console.log("Product Details:");
console.log("ID:", id);
console.log("Product:", product);
console.log("Price:", price);


let updatedInventory = [
  ...stock3,{ id: 5, product: "Headphones", price: 2000 }
];

console.log("Updated Inventory:",updatedInventory);
//example-15
let groupMembers = ["Rahul", "Kavin", "John"];
console.log("Initial Group:");
console.log(groupMembers);

groupMembers.push("Vishal");
console.log("After push:");
console.log(groupMembers);

groupMembers.pop();
console.log("After pop:");
console.log(groupMembers);

groupMembers.unshift("Ajay");
console.log("After unshift:");
console.log(groupMembers);

groupMembers.shift();
console.log("After shift:");
console.log(groupMembers);

groupMembers.splice(1, 0, "Ravi");
console.log("After splice:");
console.log(groupMembers);
console.log("Final Group List:");
console.log(groupMembers);





