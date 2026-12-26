/** Tests for the built page: ids and anchors, images, public-safety words, and each project card. */
import assert from "node:assert/strict"
import { test } from "node:test"
import { formatCount } from "../tools/render/stat.mjs"
import { data, html } from "./built.mjs"

const FEATURED = data.projects.projects.filter(isFeatured)
const FORBIDDEN = [/\$\s?\d/, /pricing/i, /\bprice/i, /part 11/i, /21 cfr/i]

function isFeatured(project) {
  return project.tier === "featured"
}

function fragmentOf(match) {
  return match[1]
}

test("each in-page link has a matching id", () => {
  const targets = [...html.matchAll(/href="#([^"]+)"/g)].map(fragmentOf)
  const missing = targets.filter(lacksId)
  assert.deepEqual(missing, [])
})

function lacksId(id) {
  return !html.includes(`id="${id}"`)
}

function sectionIds() {
  return [...html.matchAll(/<section class="section[^"]*" id="([^"]+)"/g)].map(fragmentOf)
}

function navTargets() {
  const nav = html.split('<nav class="nav"')[1].split("</nav>")[0]
  return [...nav.matchAll(/href="#([^"]+)"/g)].map(fragmentOf)
}

test("the header links to each section, in page order", () => {
  assert.ok(sectionIds().length >= 5)
  assert.deepEqual(navTargets(), sectionIds())
})

test("each id appears once", () => {
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(fragmentOf)
  assert.equal(new Set(ids).size, ids.length)
})

function isConcept(project) {
  return project.stage === "concept"
}

const CONCEPTS = FEATURED.filter(isConcept)

test("each concept has a tab panel with its own id", () => {
  CONCEPTS.forEach(hasPanel)
})

test("ChemInventory alone sits in the in-use section, with no tab", () => {
  const inUse = html.slice(html.indexOf('id="projects"'), html.indexOf('id="concepts"'))
  assert.match(inUse, /<article class="panel is-selected" id="cheminventory"/)
  assert.equal(inUse.match(/<article class="panel/g).length, 1)
  assert.doesNotMatch(inUse, /role="tab/)
})

test("each clinical concept says it is not a medical device", () => {
  for (const id of ["flexscope", "optolab"]) assert.match(cardOf(id), /Not a medical device\. Not for patient care\./)
})

function hasPanel(project) {
  assert.match(html, new RegExp(`<article class="panel[^"]*" role="tabpanel" id="${project.id}"`))
}

test("each tab names its panel, and each panel names its tab", () => {
  CONCEPTS.forEach(isWired)
})

function isWired(project) {
  assert.match(html, new RegExp(`role="tab" id="tab-${project.id}" href="#${project.id}" aria-controls="${project.id}"`))
  assert.match(html, new RegExp(`id="${project.id}" aria-labelledby="tab-${project.id}"`))
}

test("the tab list has one selected tab and shows the first panel", () => {
  assert.equal(html.match(/aria-selected="true"/g).length, 1)
  assert.equal(html.match(/<article class="panel is-selected"/g).length, 2)
  assert.match(html, /role="tablist" aria-label="[^"]+"/)
})

test("the page has one h1 and a language", () => {
  assert.equal(html.match(/<h1[\s>]/g).length, 1)
  assert.match(html, /<html lang="en">/)
})

test("each image has an alt attribute and a size", () => {
  const images = html.match(/<img\s[^>]*>/g)
  assert.ok(images.length >= 2)
  images.forEach(hasAltAndSize)
})

function hasAltAndSize(tag) {
  assert.match(tag, /\salt="[^"]*"/, tag)
  assert.match(tag, /\swidth="\d+"/, tag)
  assert.match(tag, /\sheight="\d+"/, tag)
}

function checkForbidden(pattern) {
  assert.doesNotMatch(html, pattern, `the page matches ${pattern}`)
}

test("the page has no price, no Part 11 claim and no open source claim", () => {
  FORBIDDEN.forEach(checkForbidden)
})

test("the page loads no third-party script", () => {
  const sources = [...html.matchAll(/<script[^>]*\ssrc="([^"]+)"/g)].map(fragmentOf)
  assert.deepEqual(sources.filter(isRemote), [])
})

function isRemote(source) {
  return /^(https?:)?\/\//.test(source)
}

function cardOf(id) {
  return html.match(new RegExp(`<article class="panel[^"]*" role="tabpanel" id="${id}"[\\s\\S]*?</article>`))[0]
}

test("the Bench Bridge panel says demo and sample data, and never open source", () => {
  const panel = cardOf("bench-bridge")
  assert.match(panel, /Sample data/)
  assert.match(panel, /mock LIMS/)
  assert.doesNotMatch(panel, /open[- ]source/i)
})

function positionOf(id) {
  return html.indexOf(`id="${id}"`)
}

function ascending(a, b) {
  return a - b
}

function isFound(index) {
  return index > 0
}

test("the open source section names dcurves before bioeq and hct-equity", () => {
  const order = ["dcurves", "bioeq", "hct-equity"].map(positionOf)
  assert.deepEqual([...order].sort(ascending), order)
  assert.ok(order.every(isFound))
})

test("the dcurves entry states the verified facts and the measured download count", () => {
  const entry = data.downloads.dcurves
  assert.match(html, /Apache-2\.0 license/)
  assert.ok(html.includes(formatCount(entry.count)))
  assert.ok(html.includes(`Per ${entry.source}`))
})

test("the page states no star count and no other download count", () => {
  assert.doesNotMatch(html, /\bstars?\b/i)
  assert.equal(html.match(/class="stat"/g).length, 1)
})

test("the dcurves card links the decision curve analysis website", () => {
  assert.match(html, /href="https:\/\/mskcc-epi-bio\.github\.io\/decisioncurveanalysis\/"/)
})

test("the illustration says that it shows no real data", () => {
  assert.match(html, /Illustration only\. Not real data\./)
})

test("a project panel holds its picture, a one-line summary and the buttons, and no fact list", () => {
  const section = html.slice(html.indexOf('id="projects"'), html.indexOf('id="open-source"'))
  assert.doesNotMatch(section, /class="facts"/)
  assert.equal(section.match(/class="panel__preview"/g).length, FEATURED.length)
  assert.equal(section.match(/<video class="frame__image"/g).length, FEATURED.length)
})

function isBenchBridge(project) {
  return project.id === "bench-bridge"
}

test("the Bench Bridge steps keep labels separate from their connectors", () => {
  const panel = cardOf("bench-bridge")
  assert.match(panel, /<ol class="flow" aria-label="Steps of a run">/)
  const steps = FEATURED.find(isBenchBridge).flow.steps
  const labels = [...panel.matchAll(/<li class="flow__step"[^>]*><span class="flow__label">([^<]+)<\/span><\/li>/g)]
  assert.deepEqual(labels.map(fragmentOf), steps)
})
