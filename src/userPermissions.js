export function canCreateTask(user) {
	return ["admin", "manager", "user"].includes(user.role);
}

export function canEditTask(user, task) {
	if (user.role === "admin") {
		return true;
	}

	if (user.role === "manager") {
		return true;
	}

	return task.assignedTo === user.id;
}

export function canDeleteTask(user) {
	return user.role === "admin";
}

export function canViewTask(user, task) {
	if (user.role === "admin" || user.role === "manager") {
		return true;
	}

	return task.assignedTo === user.id;
}