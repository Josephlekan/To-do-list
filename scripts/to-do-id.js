import { todoList, saveToStorage } from "./to-do-list.js";
import { renderTodoList } from "./to-do-list.js";

export function update (inputId, newValue){
    todoList.forEach((todos) => {
        if(inputId === todos.id){
            todos.value = newValue.value;
        }
        
    });
    saveToStorage()
}