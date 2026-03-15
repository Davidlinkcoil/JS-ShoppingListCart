//  <div class="w-full">
//                 <input id="filter-input" placeholder="filter items"
//                     class="capitalize text-black text-2xl pl-4 pb-2
//                     focus:outline-none border-b-2 border-b-gray-300 
//                     w-full">
    //  </div>
    // 
//                 <!-- Items constainer -Dynamicly by JS -->
//                 <div class="md:grid md:grid-cols-2 md:gap-2 md:space-y-0 flex flex-col space-y-5 mt-5 ">
//                     <!-- Items -->
//                     <div class="flex justify-between overflow-hidden font-medium capitalize border border-gray-500 rounded-md p-2">
//                         <p>item 1</p>
//                         <button>❌</button>
//                     </div>
//                     <div class="flex justify-between font-medium capitalize border border-gray-500 rounded-md p-2">
//                         <p>item 2</p>
//                         <button>❌</button>
//                     </div>
//                     <div class="flex  justify-between font-medium capitalize border border-gray-500 rounded-md p-2">
//                         <p>item 2</p>
//                         <button>❌</button>
//                     </div>
//                     <div class="flex  justify-between font-medium capitalize border border-gray-500 rounded-md p-2">
//                         <p>item 2</p>
//                         <button>❌</button>
//                     </div>
//                     <div class="flex  justify-between font-medium capitalize border border-gray-500 rounded-md p-2">
//                         <p>item 2</p>
//                         <button>❌</button>
//                     </div>
//                     <div class="item">
//                         <p>item coustome</p>
//                         <button>❌</button>
//                     </div>
//                     <!-- End of Items -->
//                 </div>
//                 <!-- End of Items Container -->
//                 <button class=" capitalize mt-5 p-2 border rounded-md border-gray-500 w-full hover:bg-gray-400 transition ease-in duration-200 ">clear all</button>
//                 <!-- End of Dynamic Data by JS -->
//             </div>

const items = [];
const createElement = (element, content="")=>{
    const newElement = document.createElement(`${element}`);
    if (content) {
        newElement.innerText = content;
    }
    return newElement;
}
// function that creates an li item from the "item" and add's it to the ul(itemList)
const addItemToList = (item,itemList)=>{
    const newListItem = createElement("li");
    const span = createElement("span",item);
    const button = createElement("button","❌");

    newListItem.classList.add("list-item");
    newListItem.append(span,button);
    itemList.appendChild(newListItem);
    console.log(newListItem);
}
const removeItemToList = (item,itemList)=>{

}

const itemForm = document.querySelector("#item-form");
const itemFormInput = document.querySelector("#item-form-input");
const itemListTable = document.querySelector("#list-table");

itemForm.addEventListener("submit", (e)=>{
    e.preventDefault();
    // Input validation
    const newItem = itemFormInput.value;
    if(newItem ===""){
        alert("no input!!");
        return;
    } 
    // Add input to item list as li item to the ul and render it to the screen
    addItemToList(newItem, itemListTable);
    
});