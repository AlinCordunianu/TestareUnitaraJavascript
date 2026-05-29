import { describe, it, expect } from "vitest";
import { validateTask, isValidTask } from "../src/taskValidator.js";

// Testam regulile de validare pentru un task
describe("Task Validator", () => {
	it("should return no errors for a valid task", () => {
		// Pregatim un task valid
		const task = {
			title: "Learn JavaScript",
			priority: "high",
			status: "todo",
			deadline: "2026-06-10"
		};

		// Validam task-ul
		const errors = validateTask(task);

		// Nu ar trebui sa avem erori
		expect(errors).toEqual([]);
	});

	it("should return error if task is missing", () => {
		// Validam o valoare goala
		const errors = validateTask(null);

		// Verificam eroarea pentru task lipsa
		expect(errors).toContain("Task is required");
	});

	it("should return error if title is too short", () => {
		// Pregatim un task cu titlu prea scurt
		const task = {
			title: "JS",
			priority: "high",
			status: "todo",
			deadline: "2026-06-10"
		};

		// Validam task-ul
		const errors = validateTask(task);

		// Verificam eroarea pentru titlu
		expect(errors).toContain("Title must have at least 3 characters");
	});

	it("should return error for invalid priority", () => {
		// Pregatim un task cu prioritate invalida
		const task = {
			title: "Learn JavaScript",
			priority: "urgent",
			status: "todo",
			deadline: "2026-06-10"
		};

		// Validam task-ul
		const errors = validateTask(task);

		// Verificam eroarea pentru prioritate
		expect(errors).toContain("Invalid priority");
	});

	it("should return error for invalid status", () => {
		// Pregatim un task cu status invalid
		const task = {
			title: "Learn JavaScript",
			priority: "high",
			status: "blocked",
			deadline: "2026-06-10"
		};

		// Validam task-ul
		const errors = validateTask(task);

		// Verificam eroarea pentru status
		expect(errors).toContain("Invalid status");
	});

	it("should return error if deadline is missing", () => {
		// Pregatim un task fara deadline
		const task = {
			title: "Learn JavaScript",
			priority: "high",
			status: "todo"
		};

		// Validam task-ul
		const errors = validateTask(task);

		// Verificam eroarea pentru deadline lipsa
		expect(errors).toContain("Deadline is required");
	});

	it("should return error for invalid deadline", () => {
		// Pregatim un task cu deadline invalid
		const task = {
			title: "Learn JavaScript",
			priority: "high",
			status: "todo",
			deadline: "invalid-date"
		};

		// Validam task-ul
		const errors = validateTask(task);

		// Verificam eroarea pentru deadline invalid
		expect(errors).toContain("Invalid deadline");
	});

	it("should return true for valid task", () => {
		// Pregatim un task valid
		const task = {
			title: "Learn JavaScript",
			priority: "high",
			status: "todo",
			deadline: "2026-06-10"
		};

		// Verificam daca task-ul este valid
		expect(isValidTask(task)).toBe(true);
	});

	it("should return false for invalid task", () => {
		// Pregatim un task invalid
		const task = {
			title: "",
			priority: "high",
			status: "todo",
			deadline: "2026-06-10"
		};

		// Verificam daca task-ul este invalid
		expect(isValidTask(task)).toBe(false);
	});
});