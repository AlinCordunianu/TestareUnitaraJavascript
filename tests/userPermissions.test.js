import { describe, it, expect } from "vitest";
import {
	canCreateTask,
	canEditTask,
	canDeleteTask,
	canViewTask
} from "../src/userPermissions.js";

// Testam permisiunile pentru fiecare tip de utilizator
describe("User Permissions", () => {
	// Utilizator cu drepturi complete
	const admin = {
		id: "admin-1",
		role: "admin"
	};

	// Utilizator cu drepturi de management
	const manager = {
		id: "manager-1",
		role: "manager"
	};

	// Utilizator normal asignat task-ului
	const regularUser = {
		id: "user-1",
		role: "user"
	};

	// Utilizator normal care nu este asignat task-ului
	const anotherUser = {
		id: "user-2",
		role: "user"
	};

	// Task folosit pentru testarea permisiunilor
	const task = {
		id: "task-1",
		title: "Task 1",
		assignedTo: "user-1"
	};

	it("should allow admin to create task", () => {
		// Adminul poate crea task-uri
		expect(canCreateTask(admin)).toBe(true);
	});

	it("should allow manager to create task", () => {
		// Managerul poate crea task-uri
		expect(canCreateTask(manager)).toBe(true);
	});

	it("should allow regular user to create task", () => {
		// Userul normal poate crea task-uri
		expect(canCreateTask(regularUser)).toBe(true);
	});

	it("should not allow unknown role to create task", () => {
		// Pregatim un rol necunoscut
		const guest = {
			id: "guest-1",
			role: "guest"
		};

		// Rolul guest nu are voie sa creeze task-uri
		expect(canCreateTask(guest)).toBe(false);
	});

	it("should allow admin to edit any task", () => {
		// Adminul poate edita orice task
		expect(canEditTask(admin, task)).toBe(true);
	});

	it("should allow manager to edit any task", () => {
		// Managerul poate edita orice task
		expect(canEditTask(manager, task)).toBe(true);
	});

	it("should allow assigned user to edit own task", () => {
		// Userul asignat poate edita task-ul lui
		expect(canEditTask(regularUser, task)).toBe(true);
	});

	it("should not allow user to edit another user's task", () => {
		// Userul neasignat nu poate edita task-ul altuia
		expect(canEditTask(anotherUser, task)).toBe(false);
	});

	it("should allow only admin to delete task", () => {
		// Doar adminul poate sterge task-uri
		expect(canDeleteTask(admin)).toBe(true);
		expect(canDeleteTask(manager)).toBe(false);
		expect(canDeleteTask(regularUser)).toBe(false);
	});

	it("should allow admin to view any task", () => {
		// Adminul poate vedea orice task
		expect(canViewTask(admin, task)).toBe(true);
	});

	it("should allow manager to view any task", () => {
		// Managerul poate vedea orice task
		expect(canViewTask(manager, task)).toBe(true);
	});

	it("should allow assigned user to view own task", () => {
		// Userul asignat poate vedea task-ul lui
		expect(canViewTask(regularUser, task)).toBe(true);
	});

	it("should not allow user to view another user's task", () => {
		// Userul neasignat nu poate vedea task-ul altuia
		expect(canViewTask(anotherUser, task)).toBe(false);
	});
});