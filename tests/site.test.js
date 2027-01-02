// Drives the demo page in a real browser: every component on it is clicked or typed into.
// BROWSER=chromium|firefox|webkit, MIN=1 for the minified files.
const { test, before, after, beforeEach, afterEach, describe } = require("node:test");
const assert = require("node:assert/strict");
const http = require("http"), fs = require("fs"), path = require("path");
const playwright = require(process.env.PLAYWRIGHT || "playwright");

const root = path.join(__dirname, "..");
const types = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".woff2": "font/woff2" };
let server, browser, url, page, errors;

describe("the demo site", () => {
before(async () => {
  server = http.createServer((request, response) => {
    let file = decodeURIComponent(request.url.split("?")[0]);
    if (file === "/") file = "/index.html";
    if (process.env.MIN) file = file.replace(/^\/(style|tokens|field-marks)\.(css|js)$/, "/$1.min.$2");
    fs.readFile(path.join(root, path.normalize(file)), (error, data) => {
      response.writeHead(error ? 404 : 200, { "content-type": types[path.extname(file)] || "application/octet-stream" });
      response.end(data);
    });
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  url = "http://127.0.0.1:" + server.address().port + "/";
  const engine = playwright[process.env.BROWSER || "chromium"];
  // EXECUTABLE: use a browser already installed on this machine, such as the distribution's Chromium
  browser = await engine.launch(process.env.EXECUTABLE ? { executablePath: process.env.EXECUTABLE, args: ["--no-sandbox"] } : {});
});
after(async () => { await browser.close(); server.closeAllConnections(); server.close(); });

const $ = (selector) => page.locator(selector);
const demo = (selector) => page.locator(".demo " + selector).first();
const evaluate = (selector, fn) => demo(selector).evaluate(fn);
const noSidewaysScroll = () => page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth);

for (const width of [360, 1280]) {
  describe(width + "px", () => {
    beforeEach(async () => {
      page = await browser.newPage({ viewport: { width, height: 800 } });
      page.setDefaultTimeout(8000);
      errors = [];
      page.on("pageerror", (error) => errors.push(error.message));
      await page.goto(url);
      await page.evaluate(() => document.fonts.ready);
    });
    afterEach(async () => {
      assert.deepEqual(errors, []);
      await page.close();
    });

    test("the stylesheets parse: no rule is silently dropped", async () => {
      for (const file of ["style.css", "tokens.css"]) {
        const css = fs.readFileSync(path.join(root, file), "utf8");
        const opened = (css.match(/\/\*/g) || []).length, closed = (css.match(/\*\//g) || []).length;
        assert.equal(opened, closed, file + ": unbalanced comment");
        assert.doesNotMatch(css.replace(/\/\*[\s\S]*?\*\//g, ""), /\*\//, file + ": text left outside a comment");
      }
    });

    test("the page fits, ids are unique and every demo shows", async () => {
      assert.ok(await noSidewaysScroll());
      const repeated = await page.evaluate(() => [...document.querySelectorAll("[id]")].map((e) => e.id).filter((id, i, all) => all.indexOf(id) !== i));
      assert.deepEqual(repeated, []);
      const empty = await page.$$eval(".demo:not(.framed)", (all) => all.filter((e) => !e.offsetHeight).map((e) => e.closest("section").querySelector("h2").textContent));
      assert.deepEqual(empty, []);
    });

    test("form controls", async () => {
      const box = $(".demo input[type=checkbox]:not([role])").nth(1);
      await box.click();
      assert.ok(await box.isChecked());
      await $(".demo input[type=radio]").nth(1).click();
      assert.equal(await $(".demo input[type=radio]").nth(0).isChecked(), false);
      const toggle = $(".demo input[role=switch]").nth(1);
      await toggle.click();
      assert.ok(await toggle.isChecked());
      const slider = demo("input[type=range]");
      const fill = () => slider.evaluate((e) => e.style.getPropertyValue("--fill"));
      assert.equal(await fill(), "40%");
      await slider.focus();
      await page.keyboard.press("End");
      assert.equal(await fill(), "100%");
    });

    test("a focused field keeps its corners", async () => {
      const field = $(".demo input[type=text]").first();
      const radius = () => field.evaluate((e) => getComputedStyle(e).borderRadius);
      const before = await radius();
      await field.focus();
      assert.equal(await radius(), before);
    });

    test("search field", async () => {
      const input = demo(".search input"), clear = demo(".search [data-clear]");
      assert.ok(await clear.isHidden());
      await input.fill("walk");
      await clear.click();
      assert.equal(await input.inputValue(), "");
      assert.ok(await input.evaluate((e) => e === document.activeElement));
      assert.ok(await clear.isHidden());
    });

    test("autocomplete filters and picks", async () => {
      const input = $("#fruit"), list = $("#fruit-list");
      await input.click();
      assert.equal(await list.locator("li:visible").count(), 5);
      await input.fill("ap");
      assert.deepEqual(await list.locator("li:visible").allTextContents(), ["Apple", "Apricot"]);
      await input.press("ArrowDown");
      await input.press("ArrowDown");
      await input.press("Enter");
      assert.equal(await input.inputValue(), "Apricot");
      assert.ok(await list.isHidden());
      await input.fill("an");
      await list.locator("li", { hasText: "Mango" }).click();
      assert.equal(await input.inputValue(), "Mango");
      await input.fill("zz");
      assert.ok(await list.isHidden());
      await input.fill("ch");
      await input.press("Escape");
      assert.ok(await list.isHidden());
    });

    test("number stepper", async () => {
      const input = demo(".stepper input"), less = demo('[data-step="-1"]'), more = demo('[data-step="1"]');
      await input.evaluate((e) => { window.changes = 0; e.addEventListener("change", () => window.changes++); });
      await less.click();
      assert.equal(await input.inputValue(), "0");
      assert.equal(await less.getAttribute("aria-disabled"), "true");
      await less.click({ force: true });
      assert.equal(await input.inputValue(), "0");
      for (let i = 0; i < 7; i++) await more.click({ force: true });
      assert.equal(await input.inputValue(), "5");
      assert.equal(await more.getAttribute("aria-disabled"), "true");
      assert.equal(await page.evaluate(() => window.changes), 6);
      await input.fill("2");
      assert.equal(await more.getAttribute("aria-disabled"), "false");
    });

    test("date and time take a value", async () => {
      for (const [type, value] of [["date", "2027-05-02"], ["time", "18:45"], ["datetime-local", "2027-05-02T18:45"]]) {
        const input = demo('input[type="' + type + '"]');
        await input.fill(value);
        assert.equal(await input.inputValue(), value);
        assert.ok((await input.boundingBox()).height >= 44);
      }
    });

    test("avatar group overlaps", async () => {
      const lefts = await $(".demo .avatar-group .avatar").evaluateAll((all) => all.map((e) => [e.offsetLeft, e.offsetWidth]));
      assert.equal(lefts.length, 4);
      assert.ok(lefts[1][0] - lefts[0][0] < lefts[0][1]);
    });

    test("dialog, toast and banner", async () => {
      await $("[data-open=entry]").click();
      assert.ok(await $("#entry").isVisible());
      // the design system's own sheet, not the browser's bordered box
      assert.equal(await $("#entry").evaluate((e) => getComputedStyle(e).borderTopWidth), "0px");
      await $("#entry .sheet-head [data-close]").click();
      assert.ok(await $("#entry").isHidden());
      await $("[data-open=saved]").click();
      assert.ok(await $("#saved").isVisible());
      await $("#update [data-close]").click();
      assert.ok(await $("#update").isHidden());
      await $("[data-open=update]").click();
      assert.ok(await $("#update").isVisible());
    });

    test("drawers open at their side and close", async () => {
      for (const [id, atStart] of [["filters", false], ["filters-start", true]]) {
        await $("[data-open=" + id + "]").click();
        const drawer = $("#" + id);
        await page.waitForFunction(([id, atStart, width]) => {
          const box = document.getElementById(id).getBoundingClientRect();
          return Math.abs(atStart ? box.left : box.right - width) < 2;
        }, [id, atStart, await page.evaluate(() => document.documentElement.clientWidth)]);
        assert.ok(await drawer.isVisible());
        await drawer.locator("[data-close]").click();
        assert.ok(await drawer.isHidden());
      }
    });

    test("segmented control and panels", async () => {
      await $("[data-panel=panel-week]").click();
      assert.ok(await $("#panel-week").isVisible());
      assert.ok(await $("#panel-day").isHidden());
      assert.equal(await $("[data-panel=panel-week]").getAttribute("aria-pressed"), "true");
    });

    test("fold and select", async () => {
      await $("[data-open=notes]").click();
      assert.ok(await $("#notes").isVisible());
      await $("#notes [data-close]").click();
      await demo(".select-value").click();
      await $("#period button[value=Monthly]").click();
      assert.equal(await demo(".select-value span").textContent(), "Monthly");
      assert.equal(await evaluate(".select select", (e) => e.value), "Monthly");
    });

    test("carousel buttons move one item", async () => {
      const row = $("#photos");
      const at = () => row.evaluate((e) => Math.round(e.scrollLeft));
      assert.equal(await at(), 0);
      await $("[data-next=photos]").click();
      await page.waitForFunction(() => {
        const row = document.getElementById("photos");
        return Math.abs(row.children[1].getBoundingClientRect().left - row.getBoundingClientRect().left) < 2;
      });
      await $("[data-prev=photos]").click();
      await page.waitForFunction(() => document.getElementById("photos").scrollLeft < 2);
      assert.ok(await noSidewaysScroll());
    });

    test("dropdown menu", async () => {
      const button = $("[popovertarget=actions]"), menu = $("#actions");
      assert.ok(await menu.isHidden());
      await button.evaluate((e) => e.scrollIntoView({ block: "center" }));
      await button.click();
      // placed on the toggle event, just after the click
      await page.waitForFunction(() => {
        const m = document.getElementById("actions").getBoundingClientRect();
        const b = document.querySelector("[popovertarget=actions]").getBoundingClientRect();
        return Math.abs(m.left - b.left) < 2 && Math.abs(m.top - b.bottom - 4) < 2;
      });
      await page.keyboard.press("Escape");
      assert.ok(await menu.isHidden());
      await button.click();
      await menu.locator("button", { hasText: "Save" }).click();
      assert.ok(await menu.isHidden());
    });

    test("tooltip shows on hover and adds no width", async () => {
      const button = demo('[data-tip="Delete"]');
      const content = () => button.evaluate((e) => getComputedStyle(e, "::after").content);
      assert.equal(await content(), "none");
      await button.hover();
      assert.notEqual(await content(), "none");
      assert.ok(await noSidewaysScroll());
    });

    test("accordion opens one at a time, and the empty state shows", async () => {
      const items = $(".demo details.accordion");
      await items.nth(0).locator("summary").click();
      assert.ok(await items.nth(0).evaluate((e) => e.open));
      await items.nth(1).locator("summary").click();
      await page.waitForFunction(() => { const all = document.querySelectorAll(".demo details.accordion"); return !all[0].open && all[1].open; });
      assert.ok(await demo(".empty .btn").isVisible());
    });

    test("browse the components", async () => {
      await $("#browse-button").click();
      const shown = () => $("#browse-list a:visible").allTextContents();
      assert.ok((await shown()).length > 20);
      await $("#browse-search").fill("stepper");
      assert.deepEqual(await shown(), ["Number stepper"]);
      await $("#browse-search").fill("avatar-group");
      assert.deepEqual(await shown(), ["Avatar & thumbnail"]);
      await $("#browse-search").fill("zzzz");
      assert.deepEqual(await shown(), []);
      assert.ok(await $("#browse-none").isVisible());
      await $("#browse-search").fill("table");
      await $("#browse-search").press("Enter");
      assert.ok(await $("#browse").isHidden());
      assert.equal(new URL(page.url()).hash, "#table");
      await page.locator("h2", { hasText: /^Table$/ }).waitFor();
      await page.waitForFunction(() => Math.abs(document.getElementById("table").getBoundingClientRect().top) < 100);
      await page.keyboard.press("/");
      assert.ok(await $("#browse").isVisible());
    });

    test("the code under a preview names what the preview shows", async () => {
      const wrong = await page.$$eval("main > section", (sections) => sections.flatMap((section) => {
        const code = [...section.querySelectorAll("pre")].map((pre) => pre.textContent).join("\n");
        const title = section.querySelector("h2").textContent;
        const tokens = [...section.querySelectorAll(".swatch span, .type-row .tok")].map((e) => e.textContent.split(" ")[0]);
        const missing = tokens.filter((t) => !code.includes("var(" + t + ")")).map((t) => title + ": " + t);
        const frames = [...section.querySelectorAll("iframe")].flatMap((f) => ["accent", "nav", "dir"].map((k) => f.dataset[k] && '="' + f.dataset[k] + '"').filter(Boolean));
        return missing.concat(frames.filter((v) => !code.includes(v)).map((v) => title + ": " + v), code ? [] : [title + ": no code"]);
      }));
      assert.deepEqual(wrong, []);
    });

    test("the radius code follows the setting", async () => {
      const code = () => $('[data-snippet="shapes"]').textContent();
      await $('[data-setting=radius] button[value="8"]').click();
      assert.match(await code(), /data-radius="8"[\s\S]*--r-full\); \/\* 31px/);
      await $('[data-setting=radius] button[value="1"]').click();
      assert.match(await code(), /data-radius="1"[\s\S]*--r-full\); \/\* 0px/);
    });

    test("global settings change the whole page", async () => {
      await $('[data-setting=radius] button[value="1"]').click();
      assert.equal(await evaluate(".btn", (e) => getComputedStyle(e).borderTopLeftRadius), "0px");
      await $('[data-setting=theme] button[value="dark"]').click();
      assert.equal(await page.evaluate(() => document.documentElement.dataset.theme), "dark");
      await page.evaluate(() => { document.documentElement.dir = "rtl"; });
      assert.ok(await noSidewaysScroll());
    });
  });
}
});
