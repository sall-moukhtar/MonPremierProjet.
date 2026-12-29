
// Récupération des éléments HTML
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");
const emptyMessage = document.getElementById("emptyMessage");

// Tableau qui contient les tâches
let tasks = [];

// Ajouter une nouvelle tâche
taskForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Veuillez saisir une tâche !");
        return;
    }

    const newTask = {
        id: Date.now(),
        text: taskText,
        completed: false
    };

    tasks.push(newTask);

    taskInput.value = "";

    displayTasks();
});

// Afficher les tâches
function displayTasks() {

    taskList.innerHTML = "";

    tasks.forEach(function(task) {

        const li = document.createElement("li");

        const span = document.createElement("span");
        span.textContent = task.text;

        if (task.completed) {
            span.style.textDecoration = "line-through";
            span.style.color = "#999";
        }

        // Bouton terminer
        const completeButton = document.createElement("button");
        completeButton.textContent = task.completed ? "Annuler" : "Terminer";

        completeButton.addEventListener("click", function() {
            task.completed = !task.completed;
            displayTasks();
        });

        // Bouton supprimer
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Supprimer";

        deleteButton.addEventListener("click", function() {
            tasks = tasks.filter(function(item) {
                return item.id !== task.id;
            });

            displayTasks();
        });

        li.appendChild(span);
        li.appendChild(completeButton);
        li.appendChild(deleteButton);

        taskList.appendChild(li);
    });

    // Mettre à jour les statistiques
    const completed = tasks.filter(function(task) {
        return task.completed;
    }).length;

    totalTasks.textContent = tasks.length;
    completedTasks.textContent = completed;
    pendingTasks.textContent = tasks.length - completed;

    // Afficher ou masquer le message
    emptyMessage.style.display = tasks.length === 0 ? "block" : "none";
}

// Affichage initial
displayTasks();
