const title = document.querySelector("#noteTitle");
const note = document.querySelector('#noteContent');
const addBtn = document.querySelector(".addNote");
const noteList = document.querySelector('.notesContainer');

function saveNotes() {
  const notes = [];

  document.querySelectorAll(".myNotes").forEach((noteDiv) => {
    const title = noteDiv.querySelector("h2").textContent;
    const content = noteDiv.querySelector("p").textContent;

    notes.push({ title, content });
  });

  localStorage.setItem("notes", JSON.stringify(notes));
}


addBtn.addEventListener('click',function (event){

   const titleContent = title.value;
   const Note = note.value;
   if(titleContent.trim() !== '' && Note.trim() !== ''){
   const heading = document.createElement('h2');
   const p = document.createElement('p');
   heading.textContent=`${titleContent}`;
   p.textContent = `${Note}`;
   const newDiv = document.createElement('div');
   newDiv.className = 'myNotes';
   noteList.appendChild(newDiv);
   newDiv.appendChild(heading);
   newDiv.appendChild(p);
   const editBtn = document.createElement('button');
   editBtn.textContent ='Edit'
   editBtn.classList.add('editBtn')
   newDiv.appendChild(editBtn)
   editBtn.addEventListener('click',(e)=>{
    const updatedText = prompt("Edit the prompt", p.textContent);
     if (updatedText !== null && updatedText.trim() !== "") {
       p.textContent = updatedText;
     }
    
   })
   const deleteBtn = document.createElement('button');
   deleteBtn.textContent = `Delete`;
   deleteBtn.classList.add('deleteBtn');
   newDiv.appendChild(deleteBtn);
   title.value='';
   note.value='';
   deleteBtn.addEventListener('click',(e)=>{
     deleteBtn.parentNode.remove();
   },false);
   }
},false);
