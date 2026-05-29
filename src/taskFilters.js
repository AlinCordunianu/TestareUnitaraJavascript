export function filterTasksByStatus(tasks, status) {
	return tasks.filter(task => task.status === status);
}

export function filterTasksByPriority(tasks, priority) {
	return tasks.filter(task => task.priority === priority);
}

export function searchTasks(tasks, searchText) {
	const normalizedSearch = searchText.toLowerCase().trim();

	return tasks.filter(task =>
		task.title.toLowerCase().includes(normalizedSearch) ||
		task.description.toLowerCase().includes(normalizedSearch)
	);
}

export function sortTasksByPriority(tasks) {
	const priorityOrder = {
		high: 1,
		medium: 2,
		low: 3
	};

	return [...tasks].sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
}

export function sortTasksByDeadline(tasks) {
	return [...tasks].sort((a, b) => new Date(a.deadline) - new Date(b.deadline));
}

export function getOverdueTasks(tasks, currentDate = new Date()) {
	return tasks.filter(task =>
		task.status !== "done" &&
		new Date(task.deadline) < currentDate
	);
}