import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import {
	createTask,
	updateTask,
	deleteTask,
	markTaskAsDone,
	getTaskById
} from "../src/taskService.js";

// Testam logica principala pentru gestionarea task-urilor
describe("Task Service", () => {
	beforeEach(() => {
		// Mock pentru id-ul generat automat
		vi.stubGlobal("crypto", {
			randomUUID: () => "mocked-id"
		});

		// Setam o data fixa pentru createdAt
		vi.useFakeTimers();
		vi.setSystemTime(new Date("2026-05-29T10:00:00.000Z"));
	});

	afterEach(() => {
		// Curatam mock-urile dupa fiecare test
		vi.useRealTimers();
		vi.unstubAllGlobals();
	});

	it("should create a new task", () => {
		// Pornim de la o lista goala
		const tasks = [];

		// Cream un task valid
		const result = createTask(tasks, {
			title: "Learn unit testing",
			description: "Use Vitest",
			priority: "high",
			status: "todo",
			deadline: "2026-06-10"
		});

		// Verificam daca task-ul a fost creat corect
		expect(result).toHaveLength(1);
		expect(result[0]).toEqual({
			id: "mocked-id",
			title: "Learn unit testing",
			description: "Use Vitest",
			priority: "high",
			status: "todo",
			deadline: "2026-06-10",
			createdAt: "2026-05-29T10:00:00.000Z"
		});
	});

	it("should create task with default description, priority and status", () => {
		// Cream un task doar cu datele obligatorii
		const result = createTask([], {
			title: "Learn testing",
			deadline: "2026-06-10"
		});

		// Verificam valorile default
		expect(result[0].description).toBe("");
		expect(result[0].priority).toBe("medium");
		expect(result[0].status).toBe("todo");
	});

	it("should throw error when creating invalid task", () => {
		// Incercam sa cream un task invalid
		expect(() => {
			createTask([], {
				title: "",
				priority: "high",
				status: "todo",
				deadline: "2026-06-10"
			});
		}).toThrow("Invalid task data");
	});

	it("should update an existing task", () => {
		// Pregatim un task existent
		const tasks = [
			{
				id: "1",
				title: "Old title",
				description: "Old description",
				priority: "low",
				status: "todo",
				deadline: "2026-06-10"
			}
		];

		// Actualizam cateva campuri
		const result = updateTask(tasks, "1", {
			title: "New title",
			priority: "high"
		});

		// Verificam modificarile si pastrarea campurilor vechi
		expect(result[0].title).toBe("New title");
		expect(result[0].priority).toBe("high");
		expect(result[0].description).toBe("Old description");
	});

	it("should throw error when updating a task that does not exist", () => {
		// Incercam sa actualizam un task inexistent
		expect(() => {
			updateTask([], "unknown-id", {
				title: "New title"
			});
		}).toThrow("Task not found");
	});

	it("should throw error when update data is invalid", () => {
		// Pregatim un task valid
		const tasks = [
			{
				id: "1",
				title: "Valid title",
				description: "Description",
				priority: "low",
				status: "todo",
				deadline: "2026-06-10"
			}
		];

		// Incercam sa il actualizam cu date invalide
		expect(() => {
			updateTask(tasks, "1", {
				title: ""
			});
		}).toThrow("Invalid task data");
	});

	it("should delete a task", () => {
		// Pregatim doua task-uri
		const tasks = [
			{ id: "1", title: "Task 1" },
			{ id: "2", title: "Task 2" }
		];

		// Stergem primul task
		const result = deleteTask(tasks, "1");

		// Verificam daca a ramas doar al doilea
		expect(result).toEqual([
			{ id: "2", title: "Task 2" }
		]);
	});

	it("should mark a task as done", () => {
		// Pregatim un task activ
		const tasks = [
			{
				id: "1",
				title: "Task 1",
				description: "",
				priority: "medium",
				status: "todo",
				deadline: "2026-06-10"
			}
		];

		// Marcam task-ul ca finalizat
		const result = markTaskAsDone(tasks, "1");

		// Verificam noul status
		expect(result[0].status).toBe("done");
	});

	it("should get task by id", () => {
		// Pregatim o lista de task-uri
		const tasks = [
			{ id: "1", title: "Task 1" },
			{ id: "2", title: "Task 2" }
		];

		// Cautam task-ul cu id-ul 2
		const result = getTaskById(tasks, "2");

		// Verificam task-ul gasit
		expect(result).toEqual({ id: "2", title: "Task 2" });
	});

	it("should return null if task is not found", () => {
		// Pregatim o lista fara id-ul cautat
		const tasks = [
			{ id: "1", title: "Task 1" }
		];

		// Cautam un task inexistent
		const result = getTaskById(tasks, "unknown-id");

		// Verificam raspunsul pentru cazul negasit
		expect(result).toBe(null);
	});

	it("should keep other tasks unchanged when updating one task", () => {
		// Pregatim doua task-uri
		const tasks = [
			{
				id: "1",
				title: "Task 1",
				description: "",
				priority: "low",
				status: "todo",
				deadline: "2026-06-10"
			},
			{
				id: "2",
				title: "Task 2",
				description: "",
				priority: "medium",
				status: "todo",
				deadline: "2026-06-15"
			}
		];

		// Actualizam doar primul task
		const result = updateTask(tasks, "1", {
			title: "Updated Task 1"
		});

		// Verificam ca al doilea task nu s-a schimbat
		expect(result[0].title).toBe("Updated Task 1");
		expect(result[1]).toEqual(tasks[1]);
	});
});