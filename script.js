const showUI = document.getElementById('show-ui');
const submitBtn = document.getElementById('submit-btn');
const btn = document.querySelector('#btn');

//fetch todos from localStorage
  let users = JSON.parse(localStorage.getItem('todos')) ||  [];
  let editingId = null;
  let isEditing = false;

//addEventListener to submitBtn
submitBtn.addEventListener('submit', handler);
function handler(e) {
  e.preventDefault()
  addFun()
 }

 //add function 
 function addFun() {
 
   const input = document.querySelector('form input').value.trim();
   if(input === ""){
     alert("Please field is empty")
     return;
    }
   if(isEditing && editingId){
    users = users.map(user=> user.id === editingId  ? {...user, user:input} : user )
      localStorage.setItem('todos', JSON.stringify(users))
   renderUI(users)
    isEditing = false;
   editingId = null;
   btn.textContent = 'ADD'
    submitBtn.reset()
   } else {
  const user  = {user: input, id: Date.now()}
   users = [ ...users, user ]
   localStorage.setItem('todos', JSON.stringify(users))
   renderUI(users)
  submitBtn.reset()
  
   }
 }



//edit function
function editFn(id){
  let currentUser;
  const editId = +(id)
  currentUser = users.find(user=> user.id === editId);
  const input = document.querySelector('form input');
  input.value = currentUser.user;
  isEditing = true;
  editingId = editId
  btn.textContent = 'UPDATE'
  

}


//delete function
function deleteFn(id){
 users = users.filter(user=> user.id !== +id)
    localStorage.setItem('todos', JSON.stringify(users))
   renderUI(users)
}

//display todos
function renderUI(displays) {
  showUI.innerHTML = ""
  displays.forEach(display=>  {
    //show content
    const li = document.createElement('li');
    li.innerHTML = `
          <li class="flex justify-around">
          <p>${display.user}</p>
          <span>
            <button  class="border rounded px-2 bg-stone-200 font-bold border-stone-200 hover:bg-[#16a34a] cursor-pointer hover:text-white edit" data-edit=${display.id}>Edit</button>
            <button class=" delete border rounded px-2 bg-stone-200  font-bold border-stone-200 hover:bg-[#dc2626] hover:text-white cursor-pointer" data-delete=${display.id}>Delete</button>
          </span>
        </li>
    `
showUI.appendChild(li);

  })
}

// // event delegation
  showUI.addEventListener('click', (e) =>{
    const editId = e.target.dataset.edit;
    const isEdit = e.target.classList.contains('edit');
    const deleteId = e.target.dataset.delete;
    const isDelete = e.target.classList.contains('delete');
    if(isEdit){
      editFn(editId)
    }
    if(isDelete) {
      deleteFn(deleteId)
    }
  })


document.addEventListener('DOMContentLoaded', function(){
  renderUI(users)
})