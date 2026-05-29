export function validateTask(task) {
	const errors = [];

	if (!task) {
		errors.push("Task is required");
		return errors;
	}

	if (!task.title || task.title.trim().length < 3) {
		errors.push("Title must have at least 3 characters");
	}

	if (!["low", "medium", "high"].includes(task.priority)) {
		errors.push("Invalid priority");
	}

	if (!["todo", "in_progress", "done"].includes(task.status)) {
		errors.push("Invalid status");
	}

	if (!task.deadline) {
		errors.push("Deadline is required");
	} else {
		const deadlineDate = new Date(task.deadline);

		if (Number.isNaN(deadlineDate.getTime())) {
			errors.push("Invalid deadline");
		}
	}

	return errors;
}

export function isValidTask(task) {
	return validateTask(task).length === 0;
}