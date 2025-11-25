// 1. Create a “groceries list” array. Each element of the array is an object that contains the name of a product, an amount needed and whether it is bought or not. Write a few functions for working with this array. 

// Display the entire list, so that the not yet purchased items go before the bought ones. 
// Adding a purchase to the list. Note that if a product already exists, the amount needs to be increased in the existing purchase, not in a new one. 
// Purchasing a product. The function accepts the name of a product and marks it as bought.


// let groceriesList = [
//     { name: "Milk", amount: 2, bought: false },
//     { name: "Bread", amount: 1, bought: true },
//     { name: "Eggs", amount: 12, bought: false },
//     { name: "Apples", amount: 5, bought: false }
// ];

// function displayList() {
//     let sort = groceriesList.sort((a, b) => a.bought - b.bought);
    
//     sort.forEach(list => {
//         let boughtItem = list.bought ? "Bought -" : "Not Bought -";
//         console.log(`${boughtItem} ${list.name} ${list.amount}`);
//     });
// }



// function addItem(name, amount) {
//    for(let i of groceriesList){
//     if(i.name===name){
//         i.amount+=amount;
//         return;
//     }
//    }
//    groceriesList.push({name,amount, bought:false});
// }
// addItem("Milk", 2)
// displayList();


// function buyItem(name) {
//     for(let i of groceriesList){
//         if(i.name===name){
//             i.bought=true;
//             console.log(`Just bought ${i.name}!`)
//             return;
//         }
//     }
//     console.log(`${name} is not on the list`);
// }
// buyItem("Milk");
// buyItem("Apples");
// buyItem("Car");



// 2. Create an array that describes a shop receipt. Each element of the array consists of the name of the product, an amount bought, and price per item. Write the following functions. 

// Print the receipt out on the screen.
// Counting the sum of the purchase.
// Extracting the most expensive item on the receipt.
// Counting an average item price on the receipt.



// let productSold = [
//     { name: "Laptop", amount: 1, price: 639.50 },
//     { name: "Mouse", amount: 2, price: 15.50 },
//     { name: "Keyboard", amount: 1, price: 39.99 },
//     { name: "Monitor", amount: 1, price: 149.99 }
// ];


// function printReceipt() {
   
//     for(let i of productSold){
//         let itemTotal = i.amount * i.price;
       
//         console.log(`${i.name} -- ${i.price}$ * ${i.amount} = ${itemTotal}$`);
//     }

//     console.log(`Total : ${getTotalSum()}$`)

// }
// printReceipt();

// function getTotalSum() {
//     let sum = 0;
//     for(let i of productSold){
//         sum+=i.amount*i.price;
//     }
//     return sum;
// }


// function getMostExpensiveItem() {
//     let max = 0;
//     let nameofExpItem = "";
//     for(let i of productSold){
//         if(i.price>max){
//             max = i.price;
//             nameofExpItem = i.name;
//         }
//     }
//     console.log(`Most Expensive item -> ${nameofExpItem} - ${max}`);
// }
// getMostExpensiveItem();

// function getAveragePrice() {
//     let count = 0;
//     for(let i of productSold){
//         count++;
//     }
//     console.log(`Average price: ${getTotalSum()/count} $`);
// }
// getAveragePrice();



// 3. Create an array of css-styles (color, font size, alignment, underline etc.) Each element of the array is an object consisting of two properties: style name and style value, Write a function that accepts the style array and a text and puts out this text via document.write() in the <p></p> tags, adding the style attribute with all the styles in the array to the opening tag.
// let styles = [
//     { property: "color", value: "blue" },
//     { property: "font-size", value: "20px" },
//     { property: "text-align", value: "center" },
//     { property: "text-decoration", value: "underline" },
//     { property: "font-weight", value: "bold" }
// ];

// function applyStyle(styles, text) {
//     let styleString = "";

//     for(i of styles){
//         styleString = `${i.property}:${i.value}`
//     }

//     document.write(`<p style="${styleString.trim()}">${text}</p>`);
// }












// 4. Create an array of academy classrooms. A classroom object consists of a name, a number of seats (10 to 20) and the faculty it is meant for. Write a few functions for working with it.

// Display all the classrooms.
// Display all the classrooms for a given faculty.
// Display only the classrooms that would fit a given group. A group object contains a name, the number of students, and the faculty name.
// A function for sorting all the classrooms by number of seats.
// A function for sorting all the classrooms by name in alphabetical order.


// let classrooms = [
//     { name: "411", seats: 200, faculty: "FIEK" },
//     { name: "408", seats: 100, faculty: "FIEK" },
//     { name: "414", seats: 50, faculty: "Ndertimtari" },
//     { name: "415", seats: 50, faculty: "Mekanika" },
//     { name: "A5", seats: 40, faculty: "Bujqesi" },
//     { name: "A3", seats: 40, faculty: "Veterinari" }
// ];


// function displayAllClassrooms() {
//     for(let i of classrooms){
//         console.log(`Classroom : ${i.name} of ${i.faculty} with ${i.seats} seats`);
//     }
// }
// displayAllClassrooms();

// function displayFacultyClassroom(faculty) {
//     let foundFaculty = 0;
//     for(let i of classrooms){
//         if(i.faculty === faculty){
//             console.log(`Classroom : ${i.name} of ${i.faculty} with ${i.seats} seats`);
//             foundFaculty++;
//         }     
//     }

//     if(foundFaculty==0){
//         return console.log("There is no classroom of that faculty");
//     }

// }
// displayFacultyClassroom("FIEK");

// function findSuitableClassrooms(group) {
//     let foundClassroom = 0;
//     for(let i of classrooms){
//         if(i.faculty===group.faculty && i.seats >= group.students){
//             console.log(`Classrooms available:  ${i.name} of ${i.faculty} with ${i.seats} seats `)
//             foundClassroom++;
//         }
//     }
//     if(foundClassroom==0){
//         console.log(`No classrooms found`);
//     }
// }

// function sortBySeats() {
//     let sortClassroomAsc = [...classrooms].sort((a, b) => a.seats - b.seats);
//     return console.log(sortClassroomAsc);

// }
// sortBySeats();

// function sortByName() {
//     let sortClassroomAsc = [...classrooms].sort((a, b) => a.name -b.name);
//     return console.log(sortClassroomAsc);
// }
// sortByName()


// Example usage:
// displayAllClassrooms();
// displayByFaculty("Mathematics");
// findSuitableClassrooms(group101);
// console.log("\nSorted by seats:", sortBySeats().map(r => `${r.name} (${r.seats})`));
// console.log("Sorted by name:", sortByName().map(r => r.name));