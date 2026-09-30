let userAdd = document.querySelector("#userTask");
let enterInList = document.querySelector("#add");
let unOrderedList = document.querySelector("#collection");

enterInList.addEventListener("click" , () => {
    console.log("userClicked on add button");
    let userResponse = userAdd.value ;
    console.log(userResponse);

   let  newList = document.createElement("li");
newList.innerText = userResponse;

unOrderedList.appendChild(newList);

    userAdd.value = "";
    console.log("now user can add new task.");

})
