export async function saveTaskToApi(task) {
	return new Promise((resolve, reject) => {
		setTimeout(() => {
			if (!task || !task.title) {
				reject(new Error("Invalid task"));
				return;
			}

			resolve({
				success: true,
				data: task
			});
		}, 100);
	});
}

export async function fetchTasksFromApi() {
	return new Promise(resolve => {
		setTimeout(() => {
			resolve([
				{
					id: "1",
					title: "Learn unit testing",
					description: "Write tests using Vitest",
					priority: "high",
					status: "todo",
					deadline: "2026-06-10",
					assignedTo: "user-1"
				},
				{
					id: "2",
					title: "Finish project",
					description: "Prepare documentation",
					priority: "medium",
					status: "in_progress",
					deadline: "2026-06-15",
					assignedTo: "user-2"
				}
			]);
		}, 100);
	});
}