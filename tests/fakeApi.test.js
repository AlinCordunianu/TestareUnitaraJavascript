import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import {
	saveTaskToApi,
	fetchTasksFromApi
} from "../src/fakeApi.js";

// Testam functiile async din API-ul fake
describe("Fake API", () => {
	beforeEach(() => {
		// Folosim timer-e fake ca sa nu asteptam timpul real
		vi.useFakeTimers();
	});

	afterEach(() => {
		// Revenim la timer-ele normale dupa fiecare test
		vi.useRealTimers();
	});

	it("should save task successfully", async () => {
		// Pregatim un task valid
		const task = {
			id: "1",
			title: "Learn testing"
		};

		// Apelam functia care salveaza task-ul
		const promise = saveTaskToApi(task);

		// Simulam trecerea celor 100ms
		vi.advanceTimersByTime(100);

		const result = await promise;

		// Verificam raspunsul primit
		expect(result.success).toBe(true);
		expect(result.data).toEqual(task);
	});

	it("should reject invalid task", async () => {
		// Pregatim un task invalid
		const task = {
			id: "1",
			title: ""
		};

		// Apelam functia care ar trebui sa dea eroare
		const promise = saveTaskToApi(task);

		// Simulam trecerea celor 100ms
		vi.advanceTimersByTime(100);

		// Verificam daca primim eroarea 
		await expect(promise).rejects.toThrow("Invalid task");
	});

	it("should fetch tasks from API", async () => {
		// Apelam functia care aduce task-urile
		const promise = fetchTasksFromApi();

		// Simulam raspunsul intarziat al API-ului
		vi.advanceTimersByTime(100);

		const result = await promise;

		// Verificam lista primita
		expect(result).toHaveLength(2);
		expect(result[0].title).toBe("Learn unit testing");
	});
});