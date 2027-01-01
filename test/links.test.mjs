import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const read = (path) =>
  JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));
const [tool] = read("../extension.json").provides.links;
const [issue] = tool.kinds;
const at = (answer, path) =>
  path
    .split(".")
    .slice(1)
    .reduce((value, name) => value?.[name], answer);

function match(href) {
  for (const pattern of issue.links) {
    const re = pattern
      .replace(/[.?]/g, "\\$&")
      .replace(/\{(\w+)(\+?)\}/g, (_, name, rest) =>
        rest ? `(?<${name}>.+)` : `(?<${name}>[^/]+)`
      );
    const found = new RegExp(`^${re}$`).exec(href.split(/[?#]/)[0]);
    if (found) return { ...found.groups };
  }
}

test("the links people paste give the id of the issue", () => {
  for (const href of [
    "https://acme.sentry.io/issues/4242",
    "https://acme.sentry.io/issues/4242/",
    "https://acme.sentry.io/issues/4242/?project=7&query=is%3Aunresolved",
    "https://acme.sentry.io/issues/4242/events/latest/",
  ])
    assert.equal(match(href)?.id, "4242", href);
  assert.equal(match("https://acme.sentry.io/projects/web/"), undefined);
  assert.equal(match("https://sentry.example/issues/4242/"), undefined);
});

test("Sentry's answer for one issue fills the card", () => {
  const answer = read("answers/issue.json");
  const card = Object.fromEntries(
    Object.entries(issue.read.map).map(([name, path]) => [
      name,
      at(answer, path),
    ])
  );
  assert.deepEqual(card, {
    id: "PUMP-STATION-1",
    title: "This is an example Python exception",
    state: "unresolved",
    person: "John Doe",
    updated: "2018-12-06T21:19:55Z",
    url: "https://sentry.io/the-interstellar-jurisdiction/pump-station/issues/1/",
  });
  assert.deepEqual(
    issue.fields.map((f) => at(answer, f.path)),
    ["error", "medium", "Pump Station", "150", "2018-11-06T21:19:55Z"]
  );
});

test("each issue Sentry finds has a title and an address", () => {
  const found = read("answers/issues.json");
  assert.equal(issue.search.items, "$");
  assert.ok(found.length > 0);
  for (const one of found)
    for (const name of ["id", "title", "state", "url"])
      assert.ok(at(one, issue.read.map[name]), name);
});

test("a key goes to Sentry alone, and at most 20 issues are asked", () => {
  assert.deepEqual(tool.hosts, ["sentry.io"]);
  assert.equal(new URL(tool.address).hostname, "sentry.io");
  assert.equal(issue.search.query.limit, "20");
});

test("an issue is a ticket", () => assert.equal(issue.is, "ticket"));
