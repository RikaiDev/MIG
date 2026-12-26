/**
 * Rule harness: the English and Chinese editions must hold the same pages and
 * the same rules, every rule must be complete, and every rule must be findable
 * through search. Usage: bun check-rules.mjs
 */
import { readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { parseRule } from "./src/plugins/rule-block.mjs";

const SHARED = ["normative", "evidence", "tech", "gate", "version"];
const COMPLETE = ["scope", "why", "wrong", "do", "impl", "verify", "gaps"];

/** pages: { "measure.md": markdown }; returns the rules by id. */
export function rulesOf(pages) {
	const rules = new Map();
	const problems = [];
	for (const [page, text] of Object.entries(pages)) {
		for (const [, body] of text.matchAll(/^```rule[^\n]*\n([\s\S]*?)^```/gm)) {
			try {
				const rule = parseRule(body);
				if (rules.has(rule.id)) problems.push(`${rule.id}: defined twice`);
				rules.set(rule.id, { ...rule, page });
			} catch (error) {
				problems.push(`${page}: ${error.message}`);
			}
		}
	}
	return { rules, problems };
}

export function inspectRules({ en, zh, searchEn, searchZh }) {
	const editions = [
		["en", rulesOf(en), searchEn],
		["zh", rulesOf(zh), searchZh],
	];
	const [[, english], [, chinese]] = editions;
	const problems = [];
	for (const page of new Set([...Object.keys(en), ...Object.keys(zh)]))
		if (!en[page] || !zh[page])
			problems.push(`${page}: missing in ${en[page] ? "zh" : "en"}`);
	for (const [lang, { rules, problems: broken }, search] of editions) {
		problems.push(...broken.map((problem) => `${lang}: ${problem}`));
		for (const rule of rules.values()) {
			for (const field of COMPLETE)
				if (!rule[field]) problems.push(`${lang}: ${rule.id} has no ${field}`);
			const anchor = `#rule-${rule.id.toLowerCase()}`;
			if (!search.some((entry) => entry.href.endsWith(anchor)))
				problems.push(`${lang}: ${rule.id} cannot be found through search`);
		}
	}
	for (const id of new Set([
		...english.rules.keys(),
		...chinese.rules.keys(),
	])) {
		const [a, b] = [english.rules.get(id), chinese.rules.get(id)];
		if (!a || !b) {
			problems.push(`${id}: missing in ${a ? "zh" : "en"}`);
			continue;
		}
		for (const field of [...SHARED, "page"])
			if (a[field] !== b[field])
				problems.push(`${id}: ${field} differs between en and zh`);
	}
	return problems;
}

if (import.meta.main) {
	const here = dirname(fileURLToPath(import.meta.url));
	const read = (dir) =>
		Object.fromEntries(
			readdirSync(join(here, dir))
				.filter((name) => name.endsWith(".md"))
				.map((name) => [name, readFileSync(join(here, dir, name), "utf-8")]),
		);
	const json = (name) =>
		JSON.parse(readFileSync(join(here, "public/assets", name), "utf-8"));
	const problems = inspectRules({
		en: read("src/content/docs"),
		zh: read("src/content/docs-zh"),
		searchEn: json("search-en.json"),
		searchZh: json("search-zh.json"),
	});
	for (const problem of problems) console.log(`FAIL ${problem}`);
	console.log(
		problems.length
			? `\n${problems.length} violation(s)`
			: "rule harness: PASS",
	);
	process.exit(problems.length ? 1 : 0);
}
