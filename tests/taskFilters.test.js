import { describe, it, expect } from "vitest";
import {
	filterTasksByStatus,
	filterTasksByPriority,
	searchTasks,
	sortTasksByPriority,
	sortTasksByDeadline,
	getOverdueTasks
} from "../src/taskFilters.js";

// Testam functiile de filtrare, cautare si sortare pentru task-uri
describe("Task Filters", () => {
	// Lista comuna de task-uri folosita in majoritatea testelor
	const tasks = [
		{
			id: "1",
			title: "Learn JavaScript",
			description: "Study functions and arrays",
			priority: "high",
			status: "todo",
			deadline: "2026-06-10"
		},
		{
			id: "2",
			title: "Write tests",
			description: "Use Vitest framework",
			priority: "medium",
			status: "in_progress",
			deadline: "2026-06-05"
		},
		{
			id: "3",
			title: "Clean code",
			description: "Refactor old files",
			priority: "low",
			status: "done",
			deadline: "2026-05-20"
		}
	];

	it("should filter tasks by status", () => {
		// Cautam task-urile cu statusul todo
		const result = filterTasksByStatus(tasks, "todo");

		// Verificam daca a fost gasit task-ul corect
		expect(result).toHaveLength(1);
		expect(result[0].id).toBe("1");
	});

	it("should filter tasks by priority", () => {
		// Cautam task-urile cu prioritate medium
		const result = filterTasksByPriority(tasks, "medium");

		// Verificam daca a fost gasit task-ul corect
		expect(result).toHaveLength(1);
		expect(result[0].id).toBe("2");
	});

	it("should search tasks by title", () => {
		// Cautam un text care apare in titlu
		const result = searchTasks(tasks, "javascript");

		// Verificam daca task-ul gasit este cel asteptat
		expect(result).toHaveLength(1);
		expect(result[0].id).toBe("1");
	});

	it("should search tasks by description", () => {
		// Cautam un text care apare in descriere
		const result = searchTasks(tasks, "vitest");

		// Verificam daca task-ul gasit este cel asteptat
		expect(result).toHaveLength(1);
		expect(result[0].id).toBe("2");
	});

	it("should return empty array when search does not match", () => {
		// Cautam un text care nu exista in niciun task
		const result = searchTasks(tasks, "python");

		// Verificam daca rezultatul este o lista goala
		expect(result).toEqual([]);
	});

	it("should sort tasks by priority", () => {
		// Sortam task-urile dupa prioritate
		const result = sortTasksByPriority(tasks);

		// Verificam ordinea prioritatilor
		expect(result.map(task => task.priority)).toEqual([
			"high",
			"medium",
			"low"
		]);
	});

	it("should sort tasks by deadline", () => {
		// Sortam task-urile dupa deadline
		const result = sortTasksByDeadline(tasks);

		// Verificam ordinea dupa id-uri
		expect(result.map(task => task.id)).toEqual(["3", "2", "1"]);
	});

	it("should get overdue tasks", () => {
		// Setam o data curenta pentru verificare
		const currentDate = new Date("2026-06-01");

		// Cautam task-urile intarziate
		const result = getOverdueTasks(tasks, currentDate);

		// Nu ar trebui sa avem task-uri intarziate active
		expect(result).toHaveLength(0);
	});

	it("should not include done tasks as overdue", () => {
		// Setam o data dupa deadline-ul task-ului finalizat
		const currentDate = new Date("2026-06-01");

		// Cautam task-urile intarziate
		const result = getOverdueTasks(tasks, currentDate);

		// Task-urile finalizate nu trebuie considerate intarziate
		expect(result.find(task => task.id === "3")).toBeUndefined();
	});

	it("should include overdue task if it is not done", () => {
		// Pregatim un task vechi care nu este finalizat
		const localTasks = [
			{
				id: "1",
				title: "Old task",
				description: "",
				priority: "high",
				status: "todo",
				deadline: "2026-05-20"
			}
		];

		// Setam o data dupa deadline
		const currentDate = new Date("2026-06-01");

		// Cautam task-urile intarziate
		const result = getOverdueTasks(localTasks, currentDate);

		// Verificam daca task-ul este considerat intarziat
		expect(result).toHaveLength(1);
		expect(result[0].id).toBe("1");
	});
});