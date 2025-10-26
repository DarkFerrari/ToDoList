export default class Todo {

constructor(title, description, dueDate, priority, notes="", checklist=[]){
    this.id= Date.now().toString();
    this.title = title;
    this.description = description;
    this.dueDate = dueDate;
    this.priority = priority;
    this.notes = notes;
    this.checklist = checklist;
    this.ompleted = false;
}
}