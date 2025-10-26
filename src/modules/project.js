import Todo from './todo.js';

export default class Project {
    constructor(name){
        this.name= name;
        this.todos = [];
    }

    addTodo(){
        const todo = new Todo(title, description, dueDate, priority, notes="", checklist=[]);
        this.todos.push(todo);
        return todo;
    };

    removeTodo(id){
        this.todos = this.todos.filter(todo => todo.id !== id);
    };
}