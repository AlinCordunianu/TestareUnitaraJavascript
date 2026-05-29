import { isValidTask } from "./taskValidator.js";

export function createTask(tasks, taskData) {
	const newTask = {
		id: crypto.randomUUID(),
		title: taskData.title,
		description: taskData.description || "",
		priority: taskData.priority || "medium",
		status: taskData.status || "todo",
		deadline: taskData.deadline,
		createdAt: new Date().toISOString()
	};

	if (!isValidTask(newTask)) {
		throw new Error("Invalid task data");
	}

	return [...tasks, newTask];
}

export function updateTask(tasks, taskId, updates) {
	const taskExists = tasks.some(task => task.id === taskId);

	if (!taskExists) {
		throw new Error("Task not found");
	}

	return tasks.map(task => {
		if (task.id !== taskId) {
			return task;
		}

		const updatedTask = {
			...task,
			...updates
		};

		if (!isValidTask(updatedTask)) {
			throw new Error("Invalid task data");
		}

		return updatedTask;
	});
}

export function deleteTask(tasks, taskId) {
	return tasks.filter(task => task.id !== taskId);
}

export function markTaskAsDone(tasks, taskId) {
	return updateTask(tasks, taskId, {
		status: "done"
	});
}

export function getTaskById(tasks, taskId) {
	return tasks.find(task => task.id === taskId) || null;
}