import { update } from "./to-do-id.js";



export const todoList = JSON.parse(localStorage.getItem('todoList')) || [];
          
      export function renderTodoList (index){
             
                    let todoHTML = '';
              todoList.forEach((todoObject, index) => {
                const {id,value, date} = todoObject;
                      const  html = `      
                        <div class="js-is-editing-${id}">
                          <span class ="value-input js-value-input-${id}"
                            data-input-id = ${id}
                            >${value}</span>
                            <span>
                                <input type="text" class="input js-input-${id}"
                                  data-input-id = ${id}>
                                  </span>
                                <span class="update-link">
                                  <a href="#"class="js-update-link js-update-link-${id}"
                                    data-input-id = ${id} >edit</a>
                        </span> 

                          <span class="save-link">
                            <a href="#"class="save-links"
                              data-input-id = ${id}
                              data-index = ${todoList[index].id}>save</a>
                          </span>
                        </div> 
                        
                      <div>${date}</div>
                      <button
                          class="del-button
                          js-delete-button"
                          data-input-id = ${id}>
                          Delete
                        </button>`;
                saveToStorage();
                        const HTML = `
                        <div>${value}</div>      
                      <div>${date}</div>`


                        if (value && date) {
                          todoHTML += html;
                        }          
          });

            
                document.querySelector('.view')
                    .innerHTML = `${todoHTML}`;
                    console.log(`${todoHTML}`);

                document.querySelectorAll('.js-update-link')
                  .forEach((update) => {
                      update.addEventListener('click', () =>{
                          const inputId = update.dataset.inputId;
                          let newValue = document.querySelector(`.js-input-${inputId}`);
                          let oldValue = document.querySelector(`.js-value-input-${inputId}`);
                          newValue.value = oldValue.innerHTML;
                          document.querySelector(`.js-is-editing-${inputId}`).classList.add('is-editing');
                      });
                  });

                
                document.querySelectorAll('.save-links')
                  .forEach((save) =>{
                      save.addEventListener('click', () => {
                          const inputId = save.dataset.inputId;
                          const index = save.dataset.index;
                          let newValue = document.querySelector(`.js-input-${inputId}`);
                          let oldValue = document.querySelector(`.js-value-input-${inputId}`);
                          oldValue.innerHTML = newValue.value;
                          update(inputId, newValue);
                          document.querySelector(`.js-is-editing-${inputId}`).classList.remove('is-editing'); 
                          if(!newValue.value){
                              renderTodoList();
                              return;
                          }
                          
                      });
                  });

                      
                  document.querySelectorAll(`.js-delete-button`)
                    .forEach((btn, index) => {
                      const inputId = btn.dataset.inputId;
                      btn.addEventListener('click', () => {
                        todoList.splice(index, 1);
                        renderTodoList();
                        saveToStorage();
                      });
                    });

                  document.querySelectorAll(`.value-input`)
                    .forEach((input) => {
                      const inputId = input.dataset.inputId;
                      input.addEventListener('click', () => {
                        document.querySelector(`.js-update-link-${inputId}`).style.opacity = 0;
                        if(document.querySelector(`.js-update-link-${inputId}`).style.opacity === 0){
                             document.querySelector(`.js-update-link-${inputId}`).style.opacity = 1;
                        }
                      });
                    });
                    saveToStorage();
            }

              
                document.querySelector('.js-button')
                  .addEventListener('click', () => {
                    addTo();
                    saveToStorage();
                });

               
              renderTodoList();
              saveToStorage();
        
              
            function addTo(){
                const valueElement = document.querySelector('.name-input');
                const value = valueElement.value;
                const dateElement = document.querySelector('.date-input');
                const date = dateElement.value;
                
                if (!value || !date) {
                  return;
                }

                todoList.push({
                  id: crypto.randomUUID(),
                  value,
                  date,
              });
                valueElement.value = '';
                dateElement.value = '';
                renderTodoList();
                saveToStorage();
          }


     export function saveToStorage(){
        localStorage.setItem('todoList', JSON.stringify(todoList));
      }


      