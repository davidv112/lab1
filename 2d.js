// Define an array of ages
const ages = [25, 31, 42, 77];

// Use .map() to loop through each element in the array
// For each element:
//   - If the element is greater than 70, print element * 2
//   - Otherwise, print the element as it is
let myArray = ages.map((element) => {
    if (element > 70) {
        console.log(element * 2);
    } else {
        console.log(element);
    }
});


//myArray.forEach(
//    (item)=>{
//        console.log(item);
//    }
//)