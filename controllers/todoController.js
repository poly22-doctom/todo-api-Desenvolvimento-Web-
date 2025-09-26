
let todos = [];
let idCounter = 1;

exports.getTodos = (req, res) => {
    res.json(todos);
};

exports.createTodo = (req, res) => {
    const { task } = req.body;
    const newTodo = { id: idCounter++, task };
    todos.push(newTodo);
    res.status(201).json(newTodo);
};

exports.updateTodo = (req, res) => {
    const { id } = req.params;
    const { task } = req.body;
    const todo = todos.find(t => t.id === parseInt(id));
    if (todo) {
        todo.task = task;
        res.json(todo);
    } else {
        res.status(404).json({ message: "Tarefa não encontrada" });
    }
};

exports.deleteTodo = (req, res) => {
    const { id } = req.params;
    const index = todos.findIndex(t => t.id === parseInt(id));
    if (index !== -1) {
        todos.splice(index, 1);
        res.json({ message: "Tarefa excluída com sucesso" });
    } else {
        res.status(404).json({ message: "Tarefa não encontrada" });
    }
};
