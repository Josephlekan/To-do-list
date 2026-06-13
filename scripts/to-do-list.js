const todoList = [];
              
            
          
          function renderTodoList (){

            let todoHTML = '';
              
          todoList.forEach((todoObject, index) => {
            const {value, date} = todoObject;
                  const  html = `      
                    <div>${value}</div>      
                    <div>${date}</div>
                    <button
                      class="del-button
                      js-delete-button">
                        Delete
                      </button>`;

                      const HTML = `
                      <div>${value}</div>      
                    <div>${date}</div>
                      `

                      if (value && date) {
                        todoHTML += html;
                      } else {
                        console.log('Todos cannot be empty');
                      }                
          });
          
             
                document.querySelector('.view')
                    .innerHTML = `${todoHTML}`;
                    console.log(`${todoHTML}`);

                document.querySelectorAll('.js-delete-button')
                  .forEach((btn, index) => {
                    btn.addEventListener('click', () => {
                      todoList.splice(index, 1);
                      renderTodoList();
                    });
                  });
                                  
              }

                document.querySelector('.js-button')
                .addEventListener('click', () => {
                  addTo();
                });
                    

              renderTodoList();
            function addTo(){
                const valueElement = document.querySelector('.name-input');
                const value = valueElement.value;
                const dateElement = document.querySelector('.date-input');
                const date = dateElement.value;

                if (!value || !date) {
                  console.log('Todos cannot be empty');
                  return;
                }

                todoList.push({
                  value,
                  date,
                
              });

                valueElement.value = '';
                dateElement.value = '';
                renderTodoList();
          }
        