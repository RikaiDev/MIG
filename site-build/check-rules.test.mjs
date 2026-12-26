import { expect, test } from "bun:test";
import { inspectRules } from "./check-rules.mjs";

const rule = (changes = {}) => {
	const fields = {
		id: "MEA-01",
		title: "Title",
		normative: "should",
		evidence: "decision",
		tech: "both",
		gate: "type",
		scope: "a",
		statement: "b",
		why: "c",
		wrong: "d",
		do: "e",
		impl: "f",
		verify: "g",
		gaps: "h",
		...changes,
	};
	const lines = Object.entries(fields).filter(([, value]) => value !== null);
	return `# Page\n\n\`\`\`rule en\n${lines.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\`\`\`\n`;
};
const search = [{ href: "/measure.html#rule-mea-01" }];
const inspect = (changes = {}) =>
	inspectRules({
		en: { "measure.md": rule() },
		zh: { "measure.md": rule() },
		searchEn: search,
		searchZh: search,
		...changes,
	});

test("accepts two editions that hold the same complete rule", () => {
	expect(inspect()).toEqual([]);
});

test.each([
	["without a named check", { gate: null }, "missing field: gate"],
	["with an unknown check", { gate: "hope" }, "bad gate: hope"],
	["without known gaps", { gaps: null }, "has no gaps"],
])("rejects a rule %s", (_name, changes, reason) => {
	const page = { "measure.md": rule(changes) };
	expect(inspect({ en: page, zh: page })).toContainEqual(
		expect.stringContaining(reason),
	);
});

test("rejects editions that disagree", () => {
	expect(
		inspect({ zh: { "measure.md": rule({ normative: "must" }) } }),
	).toEqual(["MEA-01: normative differs between en and zh"]);
});

test("rejects a page or rule that exists in one language only", () => {
	expect(inspect({ zh: {} })).toEqual([
		"measure.md: missing in zh",
		"MEA-01: missing in zh",
	]);
});

test("rejects the same rule id twice", () => {
	const twice = { "measure.md": rule() + rule() };
	expect(inspect({ en: twice })).toEqual(["en: MEA-01: defined twice"]);
});

test("rejects a rule that search cannot find", () => {
	expect(inspect({ searchZh: [] })).toEqual([
		"zh: MEA-01 cannot be found through search",
	]);
});
