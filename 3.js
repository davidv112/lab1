// Initialize an empty array to store tasks
let Tasks = [];

// Function to add a task to the Tasks array
let addTask = (task) => {
    Tasks.push(task); // Add the task to the array
    console.log(task + " has been added to my Tasks!"); // Log confirmation
    console.log("Number of tasks in my Tasks list is " + Tasks.length); // Log current number of tasks
}

// Function to list all tasks in the Tasks array
let listAllTasks = () => {
    // Loop through each task and print it
    Tasks.forEach((task) => {
        console.log(task);
    });
}

// Function to delete a task from the Tasks array
let deleteTasks = (task) => {
    let index = Tasks.indexOf(task); // Find the index of the task in the array

    if(index > -1){
        Tasks.splice(index, 1); // Remove the task from the array
        console.log(task + " task has been removed"); // Log confirmation
    } else {
        console.log(task + " was not found in my Tasks."); // Log if task not found
    }
    
    console.log("Number of tasks in my Task is " + Tasks.length); // Log current number of tasks
}

// Add tasks to the array
addTask("Work");
addTask("Eat"); 

// List all tasks
listAllTasks(); 

// Delete a task
deleteTasks("Work");

// List remaining tasks
listAllTasks(); 
