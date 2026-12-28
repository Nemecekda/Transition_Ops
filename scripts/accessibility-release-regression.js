"use strict";

const crypto = require("node:crypto");
const fs = require("node:fs");
const http = require("node:http");
const os = require("node:os");
const path = require("node:path");
const { spawn } = require("node:child_process");

const ROOT = path.resolve(__dirname, "..");
const TARGET_MINIMUM = 44;
const SCENARIOS = Object.freeze([
  { name: "320 portrait default", width: 320, height: 640, orientation: "portraitPrimary", zoom: 1 },
  { name: "375 portrait default", width: 375, height: 667, orientation: "portraitPrimary", zoom: 1 },
  { name: "320 landscape default", width: 640, height: 320, orientation: "landscapePrimary", zoom: 1 },
  { name: "375 landscape default", width: 667, height: 375, orientation: "landscapePrimary", zoom: 1 },
  { name: "320 portrait 200 percent", width: 320, height: 640, orientation: "portraitPrimary", zoom: 2 },
  { name: "375 portrait 200 percent", width: 375, height: 667, orientation: "portraitPrimary", zoom: 2 },
  { name: "320 landscape 200 percent", width: 640, height: 320, orientation: "landscapePrimary", zoom: 2 },
  { name: "375 landscape 200 percent", width: 667, height: 375, orientation: "landscapePrimary", zoom: 2 },
  { name: "320 portrait 400 percent", width: 320, height: 640, orientation: "portraitPrimary", zoom: 4 },
  { name: "375 portrait 400 percent", width: 375, height: 667, orientation: "portraitPrimary", zoom: 4 },
  { name: "320 landscape 400 percent", width: 640, height: 320, orientation: "landscapePrimary", zoom: 4 },
  { name: "375 landscape 400 percent", width: 667, height: 375, orientation: "landscapePrimary", zoom: 4 }
]);
const AUDIT_ROUTES = Object.freeze(["dashboard", "navigator", "pathway"]);

function read(relativePath) {
  return fs.readFileSync(path.join(ROOT, relativePath), "utf8");
}

function digest(relativePath) {
  return crypto.createHash("sha256")
    .update(fs.readFileSync(path.join(ROOT, relativePath)))
    .digest("hex");
}

function check(condition, label, detail) {
  if (!condition) throw new Error("FAIL " + label + (detail ? ": " + detail : ""));
  console.log("PASS " + label);
}

function literalCount(source, needle) {
  return source.split(needle).length - 1;
}

function routeMatrixComplete(routes) {
  return ["dashboard", "navigator", "pathway"].every(function(route) {
    return routes.includes(route);
  });
}

function sourceControlContract(source) {
  const lineWith = function(marker) {
    return source.split("\n").find(function(line) { return line.includes(marker); }) || "";
  };
  const prompts = lineWith('return React.createElement("button", { key: i3');
  const navigatorInput = lineWith('"aria-label": "Ask the Transition Navigator"');
  const navigatorSend = lineWith('"aria-label": "Send Navigator question"');
  const resumeDisclosure = lineWith('"aria-controls": "tops-resume-drafter-panel"');
  const formatStart = source.indexOf('return React.createElement("button", { key: m');
  const formatControl = formatStart === -1 ? "" : source.slice(formatStart, formatStart + 700);
  const lengthControl = lineWith('flex: "1 1 120px"');
  const exampleDisclosure = lineWith('"aria-controls": "tops-resume-example"');
  const jobsDisclosure = lineWith('"aria-controls": "tops-live-jobs-panel"');
  const requiredLabels = [
    "Resume header name",
    "Resume header location",
    "Resume header email",
    "Resume header phone",
    "Military specialty",
    "Years served",
    "Target job title",
    "Optional job description",
    "Additional skills",
    "Certifications",
    "Experience source",
    "Confirmed resume fact sheet"
  ];
  return {
    navigatorPrompts: prompts.includes('type: "button"') && prompts.includes("disabled: navBusy") && prompts.includes("minHeight: 44") && !prompts.includes("onKeyDown"),
    navigatorInput: navigatorInput.includes("minHeight: 44"),
    navigatorSend: navigatorSend.includes('React.createElement("button"') && navigatorSend.includes("disabled: navBusy || !navInput.trim()") && navigatorSend.includes("minHeight: 44") && !navigatorSend.includes("onKeyDown"),
    resumeDisclosure: resumeDisclosure.includes('React.createElement("button"') && resumeDisclosure.includes('"aria-expanded": aiR.open') && resumeDisclosure.includes("minHeight: 44") && !resumeDisclosure.includes("onKeyDown"),
    formatControls: source.includes('role: "group", "aria-label": "Resume format"') && formatControl.includes('type: "button"') && formatControl.includes('"aria-pressed": on') && formatControl.includes("minHeight: 44") && !formatControl.includes("onKeyDown"),
    exampleDisclosure: exampleDisclosure.includes('React.createElement("button"') && exampleDisclosure.includes('"aria-expanded": aiR.showEx') && exampleDisclosure.includes("minHeight: 44") && !exampleDisclosure.includes("onKeyDown"),
    lengthControls: lengthControl.includes("minHeight: 44") && !lengthControl.includes("minHeight: 38"),
    jobsDisclosure: jobsDisclosure.includes('React.createElement("button"') && jobsDisclosure.includes('"aria-expanded": jobsQ.open') && jobsDisclosure.includes("minHeight: 44") && !jobsDisclosure.includes("onKeyDown"),
    persistentLabels: requiredLabels.every(function(label) {
      return literalCount(source, '"aria-label": "' + label + '"') === 1;
    })
  };
}

function staticChecks() {
  const index = read("index.html");
  const manifest = JSON.parse(read("manifest.json"));
  const viewport = (index.match(/<meta\s+name=["']viewport["']\s+content=["']([^"']+)["']/i) || [])[1] || "";
  check(/<html\b[^>]*\blang=["'][^"']+["']/i.test(index), "document source declares a language");
  check(/<title>\s*[^<]+\s*<\/title>/i.test(index), "document source declares a nonempty title");
  check(!/user-scalable\s*=\s*no/i.test(viewport), "viewport does not disable user scaling");
  check(!/maximum-scale\s*=\s*(?:0|1(?:\.0*)?)(?:\D|$)/i.test(viewport), "viewport does not cap required zoom");
  check(!/screen\s*\.\s*orientation\s*\.\s*lock\s*\(/.test(index), "browser source does not force orientation");
  check(!manifest.orientation || /^(?:any|natural)$/.test(manifest.orientation), "manifest does not force orientation");
  check(/@media\s*\([^)]*prefers-reduced-motion\s*:\s*reduce[^)]*\)/i.test(index), "source defines a reduced-motion mode");

  const contract = sourceControlContract(index);
  Object.keys(contract).forEach(function(key) {
    check(contract[key], "A11Y-NR source contract " + key);
  });
  const clickOnlyNavigator = index.replace(
    'return React.createElement("button", { key: i3, type: "button"',
    'return React.createElement("div", { key: i3'
  );
  check(!sourceControlContract(clickOnlyNavigator).navigatorPrompts, "A11Y-NR-01 click-only Navigator mutation fails");
  const placeholderOnlyNavigator = index.replace('"aria-label": "Ask the Transition Navigator", ', "");
  check(!sourceControlContract(placeholderOnlyNavigator).navigatorInput, "A11Y-NR-02 placeholder-only Navigator mutation fails");
  const clickOnlyResume = index.replace(
    'React.createElement("button", { type: "button", "aria-expanded": aiR.open',
    'React.createElement("div", { "aria-expanded": aiR.open'
  );
  check(!sourceControlContract(clickOnlyResume).resumeDisclosure, "A11Y-NR-03 click-only Resume disclosure mutation fails");
  const unlabeledResume = index.replace('"aria-label": "Confirmed resume fact sheet", ', "");
  check(!sourceControlContract(unlabeledResume).persistentLabels, "A11Y-NR-04 unlabeled Resume form mutation fails");
  check(SCENARIOS.length === 12 && routeMatrixComplete(AUDIT_ROUTES), "A11Y-NR-05 full scenario and route matrix is configured");
  check(!routeMatrixComplete(["dashboard"]), "A11Y-NR-05 dashboard-only route mutation fails");
}

function sanitizeIndex(source) {
  return source.replace(
    /<link\b(?=[^>]*\brel=["']stylesheet["'])(?=[^>]*\bhref=["']https?:\/\/)[^>]*>\s*/gi,
    ""
  );
}

function sanitizeWorker(source) {
  return source.split("\n").filter(function(line) {
    return !/^\s*["']https?:\/\//.test(line);
  }).join("\n");
}

function contentType(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  return ({
    ".css": "text/css; charset=utf-8",
    ".html": "text/html; charset=utf-8",
    ".js": "application/javascript; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".png": "image/png",
    ".svg": "image/svg+xml"
  })[ext] || "application/octet-stream";
}

function createAppServer() {
  const index = sanitizeIndex(read("index.html"));
  const worker = sanitizeWorker(read("pwa-sw.js"));
  return http.createServer(function(request, response) {
    let pathname;
    try { pathname = decodeURIComponent(new URL(request.url, "http://127.0.0.1").pathname); }
    catch (error) { response.writeHead(400).end("bad request"); return; }

    if (pathname === "/" || pathname === "/index.html") {
      response.writeHead(200, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" });
      response.end(index);
      return;
    }
    if (pathname === "/pwa-sw.js") {
      response.writeHead(200, {
        "Content-Type": "application/javascript; charset=utf-8",
        "Cache-Control": "no-store",
        "Service-Worker-Allowed": "/"
      });
      response.end(worker);
      return;
    }

    let candidate = path.resolve(ROOT, pathname.replace(/^\/+/, ""));
    if (candidate !== ROOT && !candidate.startsWith(ROOT + path.sep)) {
      response.writeHead(403).end("forbidden");
      return;
    }
    try {
      if (fs.statSync(candidate).isDirectory()) candidate = path.join(candidate, "index.html");
      response.writeHead(200, { "Content-Type": contentType(candidate), "Cache-Control": "no-store" });
      response.end(fs.readFileSync(candidate));
    } catch (error) {
      response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      response.end("not found");
    }
  });
}

function createBlockingProxy() {
  const attempts = [];
  const server = http.createServer(function(request, response) {
    attempts.push(String(request.url));
    response.writeHead(502, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("external network disabled by accessibility regression");
  });
  server.on("connect", function(request, socket) {
    attempts.push("https://" + String(request.url));
    socket.on("error", function() {});
    socket.end("HTTP/1.1 502 Bad Gateway\r\nConnection: close\r\n\r\n");
  });
  return { server, attempts };
}

function listen(server) {
  return new Promise(function(resolve, reject) {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", function() {
      server.removeListener("error", reject);
      resolve(server.address().port);
    });
  });
}

function closeServer(server) {
  return new Promise(function(resolve) {
    if (!server.listening) return resolve();
    server.close(function() { resolve(); });
  });
}

function findChrome() {
  const candidates = [
    process.env.CHROME_PATH,
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Chromium.app/Contents/MacOS/Chromium",
    "/usr/bin/google-chrome",
    "/usr/bin/google-chrome-stable",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
    process.env.PROGRAMFILES && path.join(process.env.PROGRAMFILES, "Google", "Chrome", "Application", "chrome.exe"),
    process.env["PROGRAMFILES(X86)"] && path.join(process.env["PROGRAMFILES(X86)"], "Google", "Chrome", "Application", "chrome.exe")
  ].filter(Boolean);
  return candidates.find(function(candidate) {
    try { fs.accessSync(candidate, fs.constants.X_OK); return true; }
    catch (error) { return false; }
  }) || "";
}

function delay(milliseconds) {
  return new Promise(function(resolve) { setTimeout(resolve, milliseconds); });
}

async function waitForFile(filePath, child, stderrText) {
  const deadline = Date.now() + 12000;
  while (Date.now() < deadline) {
    if (fs.existsSync(filePath)) return;
    if (child.exitCode !== null) throw new Error("Chrome exited before CDP became ready: " + stderrText());
    await delay(50);
  }
  throw new Error("Chrome CDP did not become ready within 12 seconds: " + stderrText());
}

class CdpClient {
  constructor(url) {
    if (typeof WebSocket !== "function") throw new Error("Node 22 or newer with built-in WebSocket is required");
    this.nextId = 1;
    this.pending = new Map();
    this.listeners = new Map();
    this.socket = new WebSocket(url);
    this.ready = new Promise((resolve, reject) => {
      this.socket.addEventListener("open", resolve, { once: true });
      this.socket.addEventListener("error", reject, { once: true });
    });
    this.socket.addEventListener("message", (event) => {
      let message;
      try { message = JSON.parse(String(event.data)); } catch (error) { return; }
      if (message.id) {
        const pending = this.pending.get(message.id);
        if (!pending) return;
        this.pending.delete(message.id);
        clearTimeout(pending.timer);
        if (message.error) pending.reject(new Error(message.error.message || JSON.stringify(message.error)));
        else pending.resolve(message.result || {});
        return;
      }
      (this.listeners.get(message.method) || []).forEach(function(listener) {
        listener(message.params || {});
      });
    });
  }

  on(method, listener) {
    const listeners = this.listeners.get(method) || [];
    listeners.push(listener);
    this.listeners.set(method, listeners);
  }

  async send(method, params) {
    await this.ready;
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        this.pending.delete(id);
        reject(new Error("CDP timeout for " + method));
      }, 12000);
      this.pending.set(id, { resolve, reject, timer });
      this.socket.send(JSON.stringify({ id, method, params: params || {} }));
    });
  }

  close() {
    try { this.socket.close(); } catch (error) {}
  }
}

async function launchChrome(chromePath, proxyPort) {
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), "tops-a11y-chrome-"));
  const args = [
    "--headless=new",
    "--remote-debugging-port=0",
    "--user-data-dir=" + profile,
    "--no-first-run",
    "--no-default-browser-check",
    "--disable-background-networking",
    "--disable-component-update",
    "--disable-domain-reliability",
    "--disable-sync",
    "--disable-breakpad",
    "--disable-client-side-phishing-detection",
    "--metrics-recording-only",
    "--safebrowsing-disable-auto-update",
    "--disable-features=AutofillServerCommunication,MediaRouter,OptimizationHints,Translate",
    "--password-store=basic",
    "--use-mock-keychain",
    "--proxy-server=http://127.0.0.1:" + proxyPort,
    "--proxy-bypass-list=127.0.0.1;localhost",
    "--window-size=1400,1000",
    "about:blank"
  ];
  if (typeof process.getuid === "function" && process.getuid() === 0) args.unshift("--no-sandbox");
  const child = spawn(chromePath, args, { stdio: ["ignore", "ignore", "pipe"] });
  let stderr = "";
  child.stderr.on("data", function(chunk) { stderr = (stderr + chunk.toString()).slice(-12000); });
  const activePortFile = path.join(profile, "DevToolsActivePort");
  await waitForFile(activePortFile, child, function() { return stderr; });
  const port = Number(fs.readFileSync(activePortFile, "utf8").trim().split(/\r?\n/)[0]);
  if (!Number.isInteger(port) || port <= 0) throw new Error("Chrome wrote an invalid CDP port");
  const response = await fetch("http://127.0.0.1:" + port + "/json/list");
  const targets = await response.json();
  const page = targets.find(function(target) { return target.type === "page"; });
  if (!page || !page.webSocketDebuggerUrl) throw new Error("Chrome exposed no page target");
  return { child, profile, client: new CdpClient(page.webSocketDebuggerUrl), stderr: function() { return stderr; } };
}

async function stopChrome(chrome) {
  if (!chrome) return;
  if (chrome.client) chrome.client.close();
  if (chrome.child && chrome.child.exitCode === null) {
    chrome.child.kill("SIGTERM");
    await Promise.race([
      new Promise(function(resolve) { chrome.child.once("exit", resolve); }),
      delay(2000)
    ]);
    if (chrome.child.exitCode === null) chrome.child.kill("SIGKILL");
  }
  // Chrome's crash reporter can inherit stderr after the test browser exits.
  // Release our pipe so that helper cannot keep this completed runner alive.
  if (chrome.child && chrome.child.stderr) chrome.child.stderr.destroy();
  if (chrome.profile) fs.rmSync(chrome.profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
}

async function evaluate(client, expression, awaitPromise) {
  const result = await client.send("Runtime.evaluate", {
    expression,
    awaitPromise: !!awaitPromise,
    returnByValue: true,
    userGesture: true
  });
  if (result.exceptionDetails) {
    const description = result.exceptionDetails.exception && result.exceptionDetails.exception.description;
    throw new Error("browser evaluation failed: " + (description || result.exceptionDetails.text || "unknown exception"));
  }
  return result.result ? result.result.value : undefined;
}

async function waitForExpression(client, expression, label, timeoutMs) {
  const deadline = Date.now() + timeoutMs;
  let last;
  while (Date.now() < deadline) {
    try {
      last = await evaluate(client, expression, true);
      if (last) return last;
    } catch (error) { last = error.message; }
    await delay(100);
  }
  throw new Error("required rendered evidence unavailable for " + label + "; last=" + JSON.stringify(last));
}

const LOCAL_FIXTURE_SCRIPT = String.raw`
(() => {
  try {
    localStorage.setItem("tops_onboarded", "1");
    localStorage.setItem("tops_user_status", "synthetic");
  } catch (error) {}
  window.__topsA11yNetwork = [];
  try {
    const originalFetch = window.fetch;
    window.fetch = function(input, init) {
      const url = typeof input === "string" ? input : (input && input.url) || "";
      window.__topsA11yNetwork.push(String(url));
      return originalFetch.call(this, input, init);
    };
  } catch (error) {}
})();`;

const DOCUMENT_AUDIT = String.raw`((zoomFactor, failureLimit = 80) => {
  const failures = [];
  const push = (message) => { if (failures.length < failureLimit) failures.push(message); };
  const styleOf = (element) => getComputedStyle(element);
  const visible = (element) => {
    if (!(element instanceof Element)) return false;
    // Closed native details can retain descendant layout boxes in Chromium.
    // Only its summary subtree is rendered; expanded menus remain fully audited.
    for (let parent = element.parentElement; parent; parent = parent.parentElement) {
      if (parent.tagName === "DETAILS" && !parent.open) {
        const summary = parent.querySelector(":scope > summary");
        if (!summary || !summary.contains(element)) return false;
      }
    }
    const style = styleOf(element);
    const rect = element.getBoundingClientRect();
    return style.display !== "none" && style.visibility !== "hidden" && Number(style.opacity || 1) > 0 && rect.width > 0 && rect.height > 0;
  };
  const textForIds = (value) => String(value || "").trim().split(/\s+/).map((id) => document.getElementById(id)).filter(Boolean).map((node) => node.textContent || "").join(" ").trim();
  const nameOf = (element) => {
    const labelled = textForIds(element.getAttribute("aria-labelledby"));
    if (labelled) return labelled;
    const aria = (element.getAttribute("aria-label") || "").trim();
    if (aria) return aria;
    if (element.labels && element.labels.length) {
      const label = Array.from(element.labels).map((node) => node.textContent || "").join(" ").trim();
      if (label) return label;
    }
    if (element.tagName === "IMG") return (element.getAttribute("alt") || "").trim();
    if (element.tagName === "INPUT" && /^(?:button|submit|reset)$/.test(element.type)) return (element.value || "").trim();
    const title = (element.getAttribute("title") || "").trim();
    const text = (element.innerText || element.textContent || "").replace(/\s+/g, " ").trim();
    return aria || text || title;
  };
  const selectorFor = (element) => {
    const id = element.id ? "#" + element.id : "";
    const role = element.getAttribute("role") ? "[role=" + element.getAttribute("role") + "]" : "";
    return element.tagName.toLowerCase() + id + role + " " + JSON.stringify(nameOf(element).slice(0, 50));
  };
  const focusableSelector = "a[href],button,input:not([type=hidden]),select,textarea,summary,[tabindex],[contenteditable=true]";
  const interactiveSelector = "a[href],button,input:not([type=hidden]),select,textarea,summary,[role=button],[role=link],[role=checkbox],[role=radio],[role=switch],[tabindex]";
  const allowedRoles = new Set(["alert","alertdialog","application","article","banner","button","cell","checkbox","columnheader","combobox","complementary","contentinfo","definition","dialog","directory","document","feed","figure","form","generic","grid","gridcell","group","heading","img","link","list","listbox","listitem","log","main","marquee","math","menu","menubar","menuitem","menuitemcheckbox","menuitemradio","meter","navigation","none","note","option","presentation","progressbar","radio","radiogroup","region","row","rowgroup","rowheader","scrollbar","search","searchbox","separator","slider","spinbutton","status","switch","tab","table","tablist","tabpanel","term","textbox","timer","toolbar","tooltip","tree","treegrid","treeitem"]);

  if (!(document.documentElement.lang || "").trim()) push("document language is missing");
  if (!(document.title || "").trim()) push("document title is missing");

  const mains = Array.from(document.querySelectorAll("main,[role=main]")).filter(visible);
  if (mains.length !== 1) push("expected exactly one visible main landmark; found " + mains.length);
  const navs = Array.from(document.querySelectorAll("nav,[role=navigation]")).filter(visible);
  if (!navs.length) push("no visible navigation landmark");
  navs.forEach((nav) => { if (!nameOf(nav)) push("navigation landmark has no accessible name"); });

  const headings = Array.from(document.querySelectorAll("h1,h2,h3,h4,h5,h6,[role=heading]")).filter(visible);
  const h1s = headings.filter((heading) => heading.tagName === "H1" || (heading.getAttribute("role") === "heading" && heading.getAttribute("aria-level") === "1"));
  if (h1s.length !== 1) push("expected one visible level-one heading; found " + h1s.length);
  let priorLevel = 0;
  headings.forEach((heading) => {
    const level = heading.getAttribute("role") === "heading" ? Number(heading.getAttribute("aria-level")) : Number(heading.tagName.slice(1));
    if (!nameOf(heading)) push("empty heading " + selectorFor(heading));
    if (!Number.isInteger(level) || level < 1 || level > 6) push("invalid heading level " + selectorFor(heading));
    if (priorLevel && level > priorLevel + 1) push("heading level jumps from " + priorLevel + " to " + level + " at " + selectorFor(heading));
    priorLevel = level;
  });

  const ids = new Map();
  document.querySelectorAll("[id]").forEach((element) => {
    const count = (ids.get(element.id) || 0) + 1;
    ids.set(element.id, count);
  });
  ids.forEach((count, id) => { if (count > 1) push("duplicate id " + JSON.stringify(id) + " appears " + count + " times"); });

  document.querySelectorAll("[role]").forEach((element) => {
    String(element.getAttribute("role") || "").trim().split(/\s+/).forEach((role) => {
      if (role && !allowedRoles.has(role)) push("invalid role " + JSON.stringify(role) + " on " + selectorFor(element));
    });
  });
  ["aria-labelledby", "aria-describedby", "aria-controls", "aria-owns"].forEach((attribute) => {
    document.querySelectorAll("[" + attribute + "]").forEach((element) => {
      String(element.getAttribute(attribute) || "").trim().split(/\s+/).filter(Boolean).forEach((id) => {
        if (!document.getElementById(id)) push(attribute + " references missing id " + JSON.stringify(id) + " on " + selectorFor(element));
      });
    });
  });

  document.querySelectorAll('[aria-hidden="true"]').forEach((element) => {
    const hiddenFocusable = Array.from(element.querySelectorAll(focusableSelector)).filter((item) => !item.disabled && item.tabIndex >= 0 && visible(item));
    if (hiddenFocusable.length) push("aria-hidden subtree contains focusable content at " + selectorFor(hiddenFocusable[0]));
  });

  Array.from(document.querySelectorAll(interactiveSelector)).filter(visible).forEach((element) => {
    if (!nameOf(element)) push("interactive control has no accessible name: " + selectorFor(element));
    const name = nameOf(element);
    if (name && !/[\p{L}\p{N}]/u.test(name) && !element.getAttribute("aria-label") && !element.getAttribute("title")) {
      push("symbol-only control needs a descriptive name: " + selectorFor(element));
    }
  });

  Array.from(document.querySelectorAll("input:not([type=hidden]),select,textarea")).filter(visible).forEach((element) => {
    const labelled = !!nameOf(element) && (!!(element.labels && element.labels.length) || !!element.getAttribute("aria-label") || !!element.getAttribute("aria-labelledby"));
    if (!labelled) push("form control lacks a persistent programmatic label: " + selectorFor(element));
  });

  Array.from(document.images).filter(visible).forEach((image) => {
    if (!image.hasAttribute("alt")) push("image is missing alt: " + selectorFor(image));
    if ((image.getAttribute("role") === "presentation" || image.getAttribute("aria-hidden") === "true") && image.getAttribute("alt")) {
      push("decorative image has nonempty alt: " + selectorFor(image));
    }
  });

  Array.from(document.querySelectorAll("body *")).filter(visible).forEach((element) => {
    const propsKey = Object.keys(element).find((key) => key.startsWith("__reactProps$"));
    const props = propsKey && element[propsKey];
    if (!props || typeof props.onClick !== "function") return;
    const native = /^(?:A|BUTTON|INPUT|SELECT|TEXTAREA|SUMMARY)$/.test(element.tagName);
    if (native) return;
    const role = element.getAttribute("role");
    if (!/^(?:button|link|checkbox|radio|switch|tab|menuitem)$/.test(role || "") || element.tabIndex < 0 || typeof props.onKeyDown !== "function") {
      push("React click target is not keyboard-semantic: " + selectorFor(element));
    }
  });

  const liveRegions = Array.from(document.querySelectorAll('[role="status"],[role="alert"],[aria-live]'));
  if (!liveRegions.length) push("no programmatic status or alert announcement region exists");
  liveRegions.forEach((region) => {
    const live = region.getAttribute("aria-live");
    const role = region.getAttribute("role");
    if (live === "off" || (!live && role !== "status" && role !== "alert")) push("announcement region is not live: " + selectorFor(region));
  });

  const dialogs = Array.from(document.querySelectorAll('[role="dialog"],[role="alertdialog"]')).filter(visible);
  dialogs.forEach((dialog) => {
    if (dialog.getAttribute("aria-modal") !== "true") push("visible dialog is not aria-modal: " + selectorFor(dialog));
    if (!nameOf(dialog)) push("visible dialog has no accessible name: " + selectorFor(dialog));
  });

  const docWidth = Math.max(document.documentElement.scrollWidth, document.body ? document.body.scrollWidth : 0);
  const clientWidth = document.documentElement.clientWidth;
  if (docWidth > clientWidth + 1) {
    const overflowSources = Array.from(document.querySelectorAll("body,body *")).filter(visible).map((element) => {
      const rect = element.getBoundingClientRect();
      return {
        element,
        rect,
        excess: Math.max(rect.right - clientWidth, rect.width - clientWidth, element.scrollWidth - element.clientWidth)
      };
    }).filter((item) => item.excess > 1).sort((a, b) => b.excess - a.excess).slice(0, 20).map((item) => {
      return selectorFor(item.element) + " rect=" + item.rect.left.toFixed(1) + "," + item.rect.right.toFixed(1) + " width=" + item.rect.width.toFixed(1) + " scroll=" + item.element.scrollWidth + "/" + item.element.clientWidth;
    });
    push("document has horizontal overflow: scrollWidth=" + docWidth + " clientWidth=" + clientWidth + " sources=" + overflowSources.join(" || "));
  }
  Array.from(document.querySelectorAll("body *")).filter(visible).forEach((element) => {
    const rect = element.getBoundingClientRect();
    if (rect.right <= clientWidth + 1 && rect.left >= -1) return;
    let ancestor = element.parentElement;
    let intentionallyScrollable = false;
    while (ancestor && ancestor !== document.body) {
      const overflow = styleOf(ancestor).overflowX;
      if ((overflow === "auto" || overflow === "scroll") && ancestor.scrollWidth > ancestor.clientWidth) { intentionallyScrollable = true; break; }
      ancestor = ancestor.parentElement;
    }
    if (!intentionallyScrollable && styleOf(element).position !== "fixed") push("content extends outside viewport: " + selectorFor(element));
  });

  const targets = Array.from(document.querySelectorAll("button,input:not([type=hidden]),select,textarea,[role=button],[role=checkbox],[role=radio],[role=switch],summary,a[aria-label],a[title]")).filter(visible);
  targets.forEach((element) => {
    const rect = element.getBoundingClientRect();
    const width = rect.width / zoomFactor;
    const height = rect.height / zoomFactor;
    if (width + 0.5 < ${TARGET_MINIMUM} || height + 0.5 < ${TARGET_MINIMUM}) {
      push("target below ${TARGET_MINIMUM}x${TARGET_MINIMUM}: " + width.toFixed(1) + "x" + height.toFixed(1) + " " + selectorFor(element));
    }
  });

  const parseDurations = (value) => String(value || "").split(",").map((part) => {
    const text = part.trim();
    return text.endsWith("ms") ? Number.parseFloat(text) / 1000 : Number.parseFloat(text) || 0;
  });
  let maxMotionSeconds = 0;
  Array.from(document.querySelectorAll("body *")).filter(visible).forEach((element) => {
    [styleOf(element), getComputedStyle(element, "::before"), getComputedStyle(element, "::after")].forEach((style) => {
      const animation = style.animationName !== "none" ? Math.max(0, ...parseDurations(style.animationDuration)) : 0;
      const transition = style.transitionProperty !== "none" ? Math.max(0, ...parseDurations(style.transitionDuration)) : 0;
      maxMotionSeconds = Math.max(maxMotionSeconds, animation, transition);
    });
  });
  if (maxMotionSeconds > 0.05) push("reduced-motion mode leaves nonessential motion duration " + maxMotionSeconds + "s");

  const parseRgb = (value) => {
    const match = String(value).match(/rgba?\(([^)]+)\)/i);
    if (!match) return null;
    const parts = match[1].split(/[ ,/]+/).filter(Boolean).map(Number);
    if (parts.length < 3 || parts.slice(0, 3).some((item) => !Number.isFinite(item))) return null;
    return { r: parts[0], g: parts[1], b: parts[2], a: parts.length > 3 && Number.isFinite(parts[3]) ? parts[3] : 1 };
  };
  const luminance = (color) => {
    const channel = (value) => { const v = value / 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
    return 0.2126 * channel(color.r) + 0.7152 * channel(color.g) + 0.0722 * channel(color.b);
  };
  const contrast = (a, b) => { const l1 = luminance(a); const l2 = luminance(b); return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05); };
  const backgroundFor = (element) => {
    let node = element;
    while (node && node instanceof Element) {
      const style = styleOf(node);
      if (style.backgroundImage && style.backgroundImage !== "none") return null;
      const color = parseRgb(style.backgroundColor);
      if (color && color.a >= 0.95) return color;
      node = node.parentElement;
    }
    return parseRgb(styleOf(document.body).backgroundColor);
  };
  Array.from(document.querySelectorAll("body *")).filter((element) => visible(element) && Array.from(element.childNodes).some((node) => node.nodeType === Node.TEXT_NODE && node.textContent.trim())).forEach((element) => {
    const style = styleOf(element);
    const foreground = parseRgb(style.color);
    const background = backgroundFor(element);
    if (!foreground || foreground.a < 0.95 || !background) return;
    const size = Number.parseFloat(style.fontSize) || 0;
    const weight = Number.parseInt(style.fontWeight, 10) || 400;
    const large = size >= 24 || (size >= 18.66 && weight >= 700);
    const minimum = large ? 3 : 4.5;
    const ratio = contrast(foreground, background);
    if (ratio + 0.05 < minimum) push("text contrast " + ratio.toFixed(2) + ":1 below " + minimum + ":1 at " + selectorFor(element) + " foreground=" + style.color + " background=" + style.backgroundColor + " inline=" + element.getAttribute("style"));
  });

  const portraitExpected = innerHeight >= innerWidth;
  const portraitMedia = matchMedia("(orientation: portrait)").matches;
  if (portraitExpected !== portraitMedia) push("orientation media query does not match viewport geometry");
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) push("reduced-motion emulation is not active");

  return {
    failures,
    metrics: {
      clientWidth,
      docWidth,
      headings: headings.length,
      liveRegions: liveRegions.length,
      mainLandmarks: mains.length,
      maxMotionSeconds,
      navigationLandmarks: navs.length,
      targets: targets.length,
      zoom: getComputedStyle(document.documentElement).zoom
    }
  };
})`;

async function dispatchKey(client, key, modifiers) {
  const code = key === "Tab" ? "Tab" : key === "Escape" ? "Escape" : key === "Enter" ? "Enter" : key === " " ? "Space" : key;
  const windowsVirtualKeyCode = key === "Tab" ? 9 : key === "Escape" ? 27 : key === "Enter" ? 13 : key === " " ? 32 : key.length === 1 ? key.toUpperCase().charCodeAt(0) : 0;
  const text = key === "Enter" ? "\r" : key === " " ? " " : "";
  await client.send("Input.dispatchKeyEvent", { type: text ? "keyDown" : "rawKeyDown", key, code, text, unmodifiedText: text, modifiers: modifiers || 0, windowsVirtualKeyCode, nativeVirtualKeyCode: windowsVirtualKeyCode });
  await client.send("Input.dispatchKeyEvent", { type: "keyUp", key, code, modifiers: modifiers || 0, windowsVirtualKeyCode, nativeVirtualKeyCode: windowsVirtualKeyCode });
}

async function runNavigatorSurfaceChecks(client, scenarioName) {
  const initial = await evaluate(client, String.raw`(() => {
    const input = document.querySelector('[aria-label="Ask the Transition Navigator"]');
    const send = document.querySelector('[aria-label="Send Navigator question"]');
    const prompts = Array.from(document.querySelectorAll('button')).filter((button) => /BDD window|9 months out|not miss before separation/i.test(button.textContent || ""));
    return {
      inputTag: input && input.tagName,
      inputName: input && input.getAttribute("aria-label"),
      promptCount: prompts.length,
      promptTags: prompts.map((button) => button.tagName),
      promptsEnabled: prompts.every((button) => !button.disabled),
      sendTag: send && send.tagName,
      sendDisabled: send && send.disabled
    };
  })()`, false);
  check(initial.inputTag === "INPUT" && initial.inputName === "Ask the Transition Navigator", scenarioName + " Navigator input has a persistent name");
  check(initial.promptCount === 3 && initial.promptTags.every((tag) => tag === "BUTTON") && initial.promptsEnabled, scenarioName + " Navigator prompts are native enabled buttons");
  check(initial.sendTag === "BUTTON" && initial.sendDisabled === true, scenarioName + " Navigator SEND is natively disabled while empty");

  const changed = await evaluate(client, String.raw`(() => {
    const input = document.querySelector('[aria-label="Ask the Transition Navigator"]');
    if (!input) return false;
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set;
    setter.call(input, "T");
    input.dispatchEvent(new Event("input", { bubbles: true }));
    return true;
  })()`, false);
  check(changed, scenarioName + " Navigator synthetic input was entered locally");
  await waitForExpression(client, String.raw`(() => { const b=document.querySelector('[aria-label="Send Navigator question"]'); return !!b && b.disabled === false; })()`, scenarioName + " Navigator SEND enabled state", 3000);
  const after = await evaluate(client, String.raw`(() => {
    const input = document.querySelector('[aria-label="Ask the Transition Navigator"]');
    const send = document.querySelector('[aria-label="Send Navigator question"]');
    const functionRequests = (window.__topsA11yNetwork || []).filter((url) => /\/\.netlify\/functions\//.test(url));
    return {
      inputName: input && input.getAttribute("aria-label"),
      sendEnabled: !!send && !send.disabled,
      functionRequests: functionRequests.length
    };
  })()`, false);
  check(after.inputName === "Ask the Transition Navigator" && after.sendEnabled, scenarioName + " Navigator name persists after entry");
  check(after.functionRequests === 0, scenarioName + " Navigator semantics test makes zero function requests");
}

async function runResumeSurfaceChecks(client, scenarioName) {
  const menuFocused = await evaluate(client, String.raw`(() => {
    const summary = document.querySelector('#tops-career-menu > summary');
    if (!summary || !summary.getClientRects().length) return false;
    summary.focus();
    return document.activeElement === summary && !summary.parentElement.open;
  })()`, false);
  check(menuFocused, scenarioName + " Career menu starts collapsed and keyboard focusable");
  await dispatchKey(client, "Enter", 0);
  await waitForExpression(client, 'document.getElementById("tops-career-menu").open', scenarioName + " Career menu Enter activation", 3000);
  const menuAudit = await evaluate(client, DOCUMENT_AUDIT + "(Number(getComputedStyle(document.documentElement).zoom))", false);
  check(menuAudit.failures.length === 0, scenarioName + " expanded Career menu preserves reflow and semantics", menuAudit.failures.join(" | "));
  const toolsFocused = await evaluate(client, String.raw`(() => {
    const button = document.getElementById('tops-career-other-tools');
    if (!button || !button.getClientRects().length) return false;
    button.focus(); return document.activeElement === button;
  })()`, false);
  check(toolsFocused, scenarioName + " Other Career tools is keyboard focusable");
  await dispatchKey(client, "Enter", 0);
  await waitForExpression(client, String.raw`Array.from(document.querySelectorAll('nav[aria-label="Career shortcuts"] button')).some(b=>b.textContent==='Resume drafter'&&b.getClientRects().length)`, scenarioName + " Other Career tools Enter activation", 3000);
  const resumeShortcut = await evaluate(client, String.raw`(() => { const b=Array.from(document.querySelectorAll('nav[aria-label="Career shortcuts"] button')).find(b=>b.textContent==='Resume drafter'); b.focus(); return document.activeElement===b; })()`, false);
  check(resumeShortcut, scenarioName + " Resume shortcut keyboard focusable");
  await dispatchKey(client, "Enter", 0);
  await waitForExpression(client, String.raw`!!document.getElementById('tops-resume-drafter-panel').getClientRects().length`, scenarioName + " Resume shortcut Enter activation", 3000);
  await evaluate(client, "new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))", true);
  const focused = await evaluate(client, String.raw`(() => {
    const button = document.querySelector('button[aria-controls="tops-resume-drafter-panel"]');
    if (!button || !button.getClientRects().length) return { ok: false };
    button.focus();
    return { ok: document.activeElement===button, tag: button.tagName, expanded: button.getAttribute("aria-expanded") };
  })()`, false);
  check(focused.ok && focused.tag === "BUTTON" && focused.expanded === "true", scenarioName + " Resume disclosure is a keyboard-focusable native expanded button");
  await dispatchKey(client, "Enter", 0);
  await waitForExpression(client, String.raw`document.querySelector('button[aria-controls="tops-resume-drafter-panel"]').getAttribute('aria-expanded')==='false'`, scenarioName + " Resume disclosure Enter collapse", 3000);
  await waitForExpression(client, String.raw`document.activeElement.id === "tops-career-start-heading" && document.activeElement.checkVisibility()`, scenarioName + " closing Resume returns visible workspace focus", 3000);
  await evaluate(client, "new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))", true);
  await evaluate(client, "document.querySelector('#tops-career-menu > summary').focus()", false);
  await dispatchKey(client, "Enter", 0);
  await waitForExpression(client, "document.getElementById('tops-career-menu').open", scenarioName + " Career menu reopens after Resume closes", 3000);
  await evaluate(client, "document.getElementById('tops-career-other-tools').focus()", false);
  await dispatchKey(client, "Enter", 0);
  await waitForExpression(client, String.raw`Array.from(document.querySelectorAll('nav[aria-label="Career shortcuts"] button')).some(b=>b.textContent==='Resume drafter'&&b.getClientRects().length)`, scenarioName + " tools return after Resume closes", 3000);
  await evaluate(client, String.raw`Array.from(document.querySelectorAll('nav[aria-label="Career shortcuts"] button')).find(b=>b.textContent==='Resume drafter').focus()`, false);
  await dispatchKey(client, "Enter", 0);
  await waitForExpression(client, String.raw`(() => { const b=document.querySelector('button[aria-controls="tops-resume-drafter-panel"]'); const p=document.getElementById('tops-resume-drafter-panel'); return !!b && b.getAttribute('aria-expanded') === 'true' && !!p && !p.hidden; })()`, scenarioName + " Resume route keyboard reactivation", 3000);
  await evaluate(client, "new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))", true);

  const federalFocused = await evaluate(client, String.raw`(() => {
    const group = document.querySelector('[role="group"][aria-label="Resume format"]');
    const button = group && Array.from(group.querySelectorAll("button")).find((item) => /FEDERAL/.test(item.textContent || ""));
    if (!button) return false;
    button.focus();
    return true;
  })()`, false);
  check(federalFocused, scenarioName + " Resume federal-format control is keyboard focusable");
  await dispatchKey(client, " ", 0);
  await waitForExpression(client, String.raw`(() => { const g=document.querySelector('[role="group"][aria-label="Resume format"]'); const b=g&&Array.from(g.querySelectorAll('button')).find(x=>/FEDERAL/.test(x.textContent||'')); return !!b && b.getAttribute('aria-pressed') === 'true'; })()`, scenarioName + " Resume format Space activation", 3000);

  const civilianFocused = await evaluate(client, String.raw`(() => {
    const group = document.querySelector('[role="group"][aria-label="Resume format"]');
    const button = group && Array.from(group.querySelectorAll("button")).find((item) => /CIVILIAN/.test(item.textContent || ""));
    if (!button) return false;
    button.focus();
    return true;
  })()`, false);
  check(civilianFocused, scenarioName + " Resume civilian-format control is keyboard focusable");
  await dispatchKey(client, "Enter", 0);
  await waitForExpression(client, String.raw`(() => { const g=document.querySelector('[role="group"][aria-label="Resume format"]'); const b=g&&Array.from(g.querySelectorAll('button')).find(x=>/CIVILIAN/.test(x.textContent||'')); return !!b && b.getAttribute('aria-pressed') === 'true'; })()`, scenarioName + " Resume format Enter activation", 3000);

  for (const id of ["tops-resume-format-options", "tops-resume-contact-options"]) {
    const summaryFocused = await evaluate(client, `(() => { const s=document.querySelector('#${id} > summary'); if(!s || !s.getClientRects().length) return false; s.focus(); return document.activeElement===s; })()`, false);
    check(summaryFocused, scenarioName + " " + id + " summary keyboard focusable");
    await dispatchKey(client, "Enter", 0);
    await waitForExpression(client, `document.getElementById('${id}').open`, scenarioName + " " + id + " Enter activation", 3000);
  }

  const lengthFocused = await evaluate(client, String.raw`(() => {
    const button = Array.from(document.querySelectorAll("button")).find((item) => /Prefer two pages/i.test(item.textContent || ""));
    if (!button) return false;
    button.focus();
    return true;
  })()`, false);
  check(lengthFocused, scenarioName + " Resume length control is keyboard focusable");
  await dispatchKey(client, " ", 0);
  await waitForExpression(client, String.raw`(() => { const b=Array.from(document.querySelectorAll('button')).find(x=>/Prefer two pages/i.test(x.textContent||'')); return !!b && b.getAttribute('aria-pressed') === 'true'; })()`, scenarioName + " Resume length Space activation", 3000);

  const exampleFocused = await evaluate(client, String.raw`(() => {
    const button = document.querySelector('button[aria-controls="tops-resume-example"]');
    if (!button) return false;
    button.focus();
    return true;
  })()`, false);
  check(exampleFocused, scenarioName + " Resume example disclosure is keyboard focusable");
  await dispatchKey(client, " ", 0);
  await waitForExpression(client, String.raw`(() => { const b=document.querySelector('button[aria-controls="tops-resume-example"]'); const p=document.getElementById('tops-resume-example'); return !!b && b.getAttribute('aria-expanded') === 'true' && !!p && !p.hidden; })()`, scenarioName + " Resume example Space activation", 3000);

  const after = await evaluate(client, String.raw`(() => {
    const required = [
      "Resume header name", "Resume header location", "Resume header email",
      "Resume header phone", "Military specialty", "Years served",
      "Target job title", "Optional job description", "Additional skills",
      "Certifications", "Experience source"
    ];
    const functionRequests = (window.__topsA11yNetwork || []).filter((url) => /\/\.netlify\/functions\//.test(url));
    return {
      labelsPresent: required.every((label) => !!document.querySelector('[aria-label="' + label + '"]')),
      functionRequests: functionRequests.length
    };
  })()`, false);
  check(after.labelsPresent, scenarioName + " visible Resume fields keep persistent labels");
  check(after.functionRequests === 0, scenarioName + " Resume semantics test makes zero function requests");
  await runResumeFeedbackChecks(client, scenarioName);
}

async function runResumeFeedbackChecks(client, scenarioName) {
  // Local-only delayed responses exercise the shipped React handler. No provider runs.
  await evaluate(client, String.raw`(() => {
    window.__topsResumeFeedback = { originalFetch: window.fetch, calls: 0, pending: null };
    window.fetch = function(input, init) {
      const url = typeof input === "string" ? input : input.url;
      if (!/\/.netlify\/functions\/resume(?:$|\?)/.test(url)) {
        return window.__topsResumeFeedback.originalFetch.call(this, input, init);
      }
      window.__topsResumeFeedback.calls += 1;
      return new Promise((resolve) => { window.__topsResumeFeedback.pending = resolve; });
    };
    return true;
  })()`, false);
  try {
    for (const mode of ["CIVILIAN", "FEDERAL"]) {
      await evaluate(client, `(() => {
        const group = document.querySelector('[role="group"][aria-label="Resume format"]');
        Array.from(group.querySelectorAll('button')).find(b => b.textContent.includes(${JSON.stringify(mode)})).focus();
        return true;
      })()`, false);
      await dispatchKey(client, "Enter", 0);
      const cases = [
        { name: "validation", status: 400, error: "Tell us what you actually did — at least a sentence or two." },
        { name: "budget denial", status: 429, error: "Synthetic budget denial", moveFocus: true },
        { name: "provider unavailable", status: 502, error: "Synthetic provider unavailable" },
        { name: "non-JSON transport failure", status: 500, html: true, error: "Still warming up — give it 10 seconds and tap GENERATE once more." }
      ];
      for (const item of cases) {
        const label = scenarioName + " " + mode + " " + item.name;
        const before = await evaluate(client, String.raw`(() => {
          const button = Array.from(document.querySelectorAll('#tops-resume-drafter-panel button')).find(b => b.textContent === 'BUILD MY FACT SHEET');
          button.focus();
          window.__topsResumeFeedback.button = button;
          return window.__topsResumeFeedback.calls;
        })()`, false);
        await dispatchKey(client, "Enter", 0);
        await waitForExpression(client, "!!window.__topsResumeFeedback.pending", label + " delayed request", 3000);
        const busy = await evaluate(client, String.raw`(() => {
          const b = window.__topsResumeFeedback.button;
          return { focused: document.activeElement === b, disabled: b.disabled,
            busy: b.getAttribute('aria-disabled') === 'true', text: b.textContent };
        })()`, false);
        check(busy.focused && !busy.disabled && busy.busy && busy.text === "CHECKING FACTS…", label + " busy button retains keyboard focus and exposes unavailable state", JSON.stringify(busy));
        await dispatchKey(client, "Enter", 0);
        await dispatchKey(client, " ", 0);
        // Let native key activation and painting complete while the response is held.
        await evaluate(client, "new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))", true);
        if (item.name === "validation") {
          const pendingAudit = await evaluate(client, DOCUMENT_AUDIT + "(" + "Number(getComputedStyle(document.documentElement).zoom)" + ")", false);
          check(pendingAudit.failures.length === 0, label + " busy presentation retains readable contrast, reflow, and semantics", pendingAudit.failures.join(" | "));
        }
        check(await evaluate(client, "window.__topsResumeFeedback.calls", false) === before + 1, label + " repeated activation makes no duplicate request");
        if (item.moveFocus) await dispatchKey(client, "Tab", 0);
        await evaluate(client, `(() => {
          window.__topsResumeFeedback.expectedFocus = document.activeElement;
          const resolve = window.__topsResumeFeedback.pending;
          window.__topsResumeFeedback.pending = null;
          resolve(new Response(${JSON.stringify(item.html ? "<html>synthetic failure</html>" : JSON.stringify({ error: item.error }))}, {
            status: ${item.status}, headers: { 'Content-Type': ${JSON.stringify(item.html ? "text/html" : "application/json")}, 'X-Transition-Ops-Resume-Handler': '1' }
          }));
          return true;
        })()`, false);
        await waitForExpression(client, "window.__topsResumeFeedback.button.textContent === 'BUILD MY FACT SHEET'", label + " completed request", 3000);
        const result = await evaluate(client, String.raw`(() => {
          const panel = document.getElementById('tops-resume-drafter-panel');
          const alert = panel.querySelector('[role="alert"]');
          return { text: alert && alert.textContent, atomic: alert && alert.getAttribute('aria-atomic'),
            focusPreserved: document.activeElement === window.__topsResumeFeedback.expectedFocus,
            available: window.__topsResumeFeedback.button.getAttribute('aria-disabled') === 'false',
            calls: window.__topsResumeFeedback.calls };
        })()`, false);
        check(result.text === item.error && result.atomic === "true", label + " exact failure text is an atomic alert", JSON.stringify(result));
        check(result.focusPreserved && result.available && result.calls === before + 1, label + " completion preserves current focus and allows a deliberate retry", JSON.stringify(result));
        const tree = await client.send("Accessibility.getFullAXTree");
        check(tree.nodes.some(node => node.role && node.role.value === "alert" && (node.properties || []).some(p => p.name === "live" && p.value.value === "assertive")), label + " browser accessibility tree exposes assertive alert semantics");
      }
    }
  } finally {
    await evaluate(client, "window.fetch = window.__topsResumeFeedback.originalFetch; delete window.__topsResumeFeedback; true", false);
  }
}

async function privacyGeometry(client) {
  for (let attempt = 0; attempt < 5; attempt += 1) {
    await evaluate(client, "(() => { if (document.activeElement) document.activeElement.blur(); window.scrollTo(0, document.scrollingElement.scrollHeight); return new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))); })()", true);
    const geometry = await evaluate(client, String.raw`(() => {
      const target = Array.from(document.querySelectorAll('button,[role="button"]')).find(el => el.textContent.trim() === "Privacy");
      const nav = document.querySelector(".bottom-nav");
      if (!target || !nav) return { clear: false, reason: "Privacy or primary navigation missing" };
      const r = target.getBoundingClientRect(), n = nav.getBoundingClientRect();
      const navStyle = getComputedStyle(nav);
      const overlay = ["fixed", "sticky"].includes(navStyle.position) && navStyle.bottom !== "auto";
      const clearBottom = overlay ? n.top : innerHeight;
      const zoom = Number(getComputedStyle(document.documentElement).zoom) || 1;
      const points = [[r.left+3,r.top+3],[r.right-3,r.top+3],[r.left+3,r.bottom-3],[r.right-3,r.bottom-3],[(r.left+r.right)/2,(r.top+r.bottom)/2]];
      const hits = points.every(([x,y]) => { const hit=document.elementFromPoint(x,y); return hit === target || target.contains(hit); });
      const atEnd = Math.abs(document.scrollingElement.scrollHeight - innerHeight - scrollY) <= 2;
      return { clear: atEnd && r.top >= 0 && r.bottom <= clearBottom - 5*zoom && r.left >= 0 && r.right <= innerWidth && r.width >= 44*zoom-1 && r.height >= 44*zoom-1 && hits,
        atEnd, hits, scrollY, scrollHeight:document.scrollingElement.scrollHeight, clientHeight:document.scrollingElement.clientHeight, innerHeight, targetTop:r.top, targetBottom:r.bottom, navTop:n.top, navHeight:n.height, navOverlay:overlay,
        width:r.width, height:r.height, gap:n.top-r.bottom, x:(r.left+r.right)/2, y:(r.top+r.bottom)/2 };
    })()`, false);
    if (geometry.atEnd || attempt === 4) return geometry;
  }
}

async function runPrivacyPointerChecks(client, label) {
  const geometry = await privacyGeometry(client);
  check(geometry.clear, label + " unfocused Privacy fully clears navigation and receives pointer hits at maximum scroll", JSON.stringify(geometry));
  console.log("PRIVACY GEOMETRY " + label + " " + JSON.stringify(geometry));
  for (const type of ["mousePressed", "mouseReleased"]) {
    await client.send("Input.dispatchMouseEvent", { type, x:geometry.x, y:geometry.y, button:"left", clickCount:1 });
  }
  await waitForExpression(client, "!!document.querySelector('#tops-about-title')", label + " pointer opens About", 5000);
  check(await evaluate(client, "document.querySelector('[aria-labelledby=\"tops-about-title\"]').contains(document.activeElement)", false), label + " About receives focus after pointer activation");
  await dispatchKey(client, "Escape", 0);
  await waitForExpression(client, "!document.querySelector('#tops-about-title')", label + " Escape closes About", 5000);
  check(await evaluate(client, "document.activeElement.textContent.trim() === 'Privacy'", false), label + " About restores Privacy focus");
  await dispatchKey(client, "Enter", 0);
  await waitForExpression(client, "!!document.querySelector('#tops-about-title')", label + " Enter reopens About", 5000);
  await dispatchKey(client, "Escape", 0);
  await waitForExpression(client, "!document.querySelector('#tops-about-title')", label + " keyboard Escape closes About", 5000);
  await dispatchKey(client, "Tab", 0);
  check((await privacyGeometry(client)).clear, label + " Privacy stays visible after focus leaves");
}

async function runPrivacyClearanceMatrix(client, origin) {
  for (const scenario of [
    {name:"desktop reported viewport",width:862,height:800,padding:0},
    {name:"desktop wide",width:1440,height:900,padding:0},
    {name:"mobile safe-area 34",width:375,height:667,padding:34},
    {name:"mobile safe-area 59 and enlarged labels",width:320,height:640,padding:59,largeText:true},
    {name:"landscape safe-area 21",width:667,height:375,padding:21}
  ]) {
    await client.send("Emulation.setDeviceMetricsOverride", { width:scenario.width,height:scenario.height,deviceScaleFactor:1,mobile:scenario.width<700 });
    await client.send("Page.navigate", {url:origin+"/?tool=dashboard&a11y_privacy=1"});
    await waitForExpression(client, "!!document.querySelector('.bottom-nav') && document.readyState === 'complete'", "Privacy matrix app", 12000);
    if (scenario.padding) {
      // Simulate the computed navigation padding supplied by a device safe area.
      // This checks live resize handling; it is not an iPhone hardware/AT claim.
      await evaluate(client, "document.querySelector('.bottom-nav').style.paddingBottom = " + JSON.stringify(scenario.padding+"px") + "; true", false);
    }
    if (scenario.largeText) await evaluate(client, "document.querySelectorAll('.bottom-nav .nav-label').forEach(el => el.style.fontSize = '20px'); true", false);
    await delay(150);
    await runPrivacyPointerChecks(client, scenario.name);
    if (scenario.name === "mobile safe-area 34") {
      const saved = await evaluate(client, String.raw`(() => { const t=Array.from(document.querySelectorAll('[role=button]')).find(el=>el.textContent.trim()==="Privacy"); const saved=t.parentElement.style.paddingBottom; t.parentElement.style.paddingBottom="26px"; return saved; })()`, false);
      const old = await privacyGeometry(client);
      check(!old.clear && old.targetBottom > old.navTop, "Privacy regression rejects the original 26px footer defect", JSON.stringify(old));
      await evaluate(client, "Array.from(document.querySelectorAll('[role=button]')).find(el=>el.textContent.trim()==='Privacy').parentElement.style.paddingBottom=" + JSON.stringify(saved) + "; true", false);
      check((await privacyGeometry(client)).clear, "Privacy clearance restored after negative control");
    }
  }
}

async function runKeyboardChecks(client) {
  // Start the walk from the top of the page on every platform. blur() alone leaves the browser's
  // sequential-focus starting point on the last control the preceding checks used. When that is the
  // last control on the page, Chrome on Linux sends the next Tab out of the page and focus reads as
  // the document, while Chrome on macOS continues with the first control. Focusing the body resets
  // the starting point, so the first Tab lands on the first control everywhere.
  await evaluate(client, "(() => { if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); const body = document.body; const had = body.hasAttribute('tabindex'); const previous = body.getAttribute('tabindex'); body.setAttribute('tabindex', '-1'); body.focus({ preventScroll: true }); if (had) body.setAttribute('tabindex', previous); else body.removeAttribute('tabindex'); window.scrollTo(0, 0); return true; })()", false);
  const visited = new Set();
  for (let index = 0; index < 16; index += 1) {
    await dispatchKey(client, "Tab", 0);
    const info = await evaluate(client, String.raw`(() => {
      const element = document.activeElement;
      if (!element || element === document.body || element === document.documentElement) return { failure: "focus remained on the document" };
      const rect = element.getBoundingClientRect();
      const style = getComputedStyle(element);
      const labelled = String(element.getAttribute("aria-label") || "").trim();
      const text = String(element.innerText || element.value || element.title || "").replace(/\s+/g, " ").trim();
      const name = labelled || text;
      const indicator = (style.outlineStyle !== "none" && Number.parseFloat(style.outlineWidth) > 0) || style.boxShadow !== "none";
      const x = Math.min(innerWidth - 1, Math.max(0, rect.left + Math.min(rect.width / 2, 10)));
      const y = Math.min(innerHeight - 1, Math.max(0, rect.top + Math.min(rect.height / 2, 10)));
      const hit = document.elementFromPoint(x, y);
      return {
        failure: "",
        signature: element.tagName + "|" + name,
        name,
        visible: rect.width > 0 && rect.height > 0 && style.display !== "none" && style.visibility !== "hidden",
        indicator,
        outlineStyle: style.outlineStyle,
        outlineWidth: style.outlineWidth,
        boxShadow: style.boxShadow,
        matchesFocus: element.matches(":focus"),
        matchesFocusVisible: element.matches(":focus-visible"),
        unobscured: !!hit && (hit === element || element.contains(hit) || hit.contains(element))
      };
    })()`, false);
    check(!info.failure, "keyboard Tab moves focus to a control", info.failure);
    check(info.visible, "keyboard-focused control is visible", info.signature);
    check(!!info.name, "keyboard-focused control has an accessible name", info.signature);
    check(info.indicator, "keyboard-focused control has a visible focus indicator", info.signature + " outline=" + info.outlineStyle + "/" + info.outlineWidth + " shadow=" + info.boxShadow + " focus=" + info.matchesFocus + " focusVisible=" + info.matchesFocusVisible);
    check(info.unobscured, "keyboard-focused control is not obscured", info.signature);
    visited.add(info.signature);
  }
  check(visited.size >= 4, "keyboard traversal reaches multiple distinct controls", "distinct=" + visited.size);
}

async function runAboutTabPreferenceChecks(client) {
  const skippedLinks = await evaluate(client, String.raw`(() => {
    const dialog = document.querySelector('[role="dialog"][aria-labelledby="tops-about-title"]');
    const close = dialog && dialog.querySelector('button[aria-label="Close About Transition OPS"]');
    const link = dialog && dialog.querySelector('a[href]');
    const background = document.querySelector('button[aria-label*="Switch to"]');
    if (!close || !link || !background) return { ok: false, reason: "About controls or background fixture missing" };
    const controls = [close, link];
    const steps = [];
    // Synthetic KeyboardEvents have no browser default. Model Safari's observed
    // skipped-link default only when the app leaves Tab uncancelled.
    for (const modifiers of [{shiftKey:false,altKey:false}, {shiftKey:true,altKey:false}, {shiftKey:false,altKey:true}, {shiftKey:true,altKey:true}]) {
      close.focus();
      for (let step = 0; step < controls.length * 2; step += 1) {
        const before = controls.indexOf(document.activeElement);
        const expected = (before + (modifiers.shiftKey ? -1 : 1) + controls.length) % controls.length;
        const event = new KeyboardEvent("keydown", {key:"Tab",code:"Tab",bubbles:true,cancelable:true,...modifiers});
        document.activeElement.dispatchEvent(event);
        if (!event.defaultPrevented) background.focus();
        steps.push({ ...modifiers, before, expected, actual:controls.indexOf(document.activeElement), cancelled:event.defaultPrevented, inside:dialog.contains(document.activeElement) });
      }
    }
    close.focus();
    return { ok:steps.every(step => step.inside && step.actual === step.expected), steps };
  })()`, false);
  console.log("ABOUT TAB SKIP FIXTURE " + JSON.stringify(skippedLinks));
  check(skippedLinks.ok, "About cycles each Tab step when native traversal skips links", JSON.stringify(skippedLinks));

  // Exercise real browser key dispatch too, including reverse and Option-Tab.
  for (const modifiers of [0, 8, 1, 9]) {
    await evaluate(client, "document.querySelector('[aria-label=\"Close About Transition OPS\"]').focus(); true", false);
    for (let step = 0; step < 4; step += 1) {
      const before = await evaluate(client, "document.activeElement.tagName", false);
      await dispatchKey(client, "Tab", modifiers);
      const after = await evaluate(client, "(() => { const d=document.querySelector('[aria-labelledby=\"tops-about-title\"]'); return {inside:d.contains(document.activeElement), tag:document.activeElement.tagName}; })()", false);
      check(after.inside && after.tag !== before, "About actual Tab changes control and stays inside, modifiers=" + modifiers + " step=" + step);
    }
  }

  const recovered = await evaluate(client, String.raw`(() => {
    const dialog = document.querySelector('[aria-labelledby="tops-about-title"]');
    const link = dialog.querySelector('a[href]');
    const background = document.querySelector('button[aria-label*="Switch to"]');
    link.focus();
    background.focus();
    return dialog.contains(document.activeElement) && document.activeElement.getAttribute("aria-label") === "Close About Transition OPS";
  })()`, false);
  check(recovered, "About recovers background focus while open");
}

async function runPolicyDialogChecks(client, label, zoom) {
  const baseDepth = await evaluate(client, "(history.state && history.state.tops) || 0", false);
  await evaluate(client, "document.querySelector('.tops-policy-disclosure > summary').focus(); true", false);
  await dispatchKey(client, "Enter");
  await waitForExpression(client, "document.querySelector('.tops-policy-disclosure').open", label + " disclosure opens", 3000);
  await dispatchKey(client, "Tab");
  check(await evaluate(client, "document.activeElement.matches('.tops-policy-copy-action')", false), label + " keyboard reaches policy invoker");
  await dispatchKey(client, "Enter");
  await waitForExpression(client, "!!document.getElementById('tops-policy-dialog')", label + " policy modal opens", 3000);
  const state = await evaluate(client, String.raw`(() => {
    const d = document.getElementById('tops-policy-dialog');
    const a = Array.from(d.querySelectorAll('a')).find(n => n.href.includes('house-bill/9237'));
    return { role: d.getAttribute('role'), modal: d.getAttribute('aria-modal'),
      named: !!document.getElementById(d.getAttribute('aria-labelledby')),
      inside: d.contains(document.activeElement), signed: a.parentElement.textContent.includes('was signed December 28, 2026'),
      caveat: a.parentElement.textContent.includes('does not establish your first payment date'),
      controls: d.querySelectorAll('button,a[href]').length,
      inert: Array.from(d.parentElement.parentElement.children).filter(n => n !== d.parentElement).every(n => n.inert) };
  })()`, false);
  check(state.role === 'dialog' && state.modal === 'true' && state.named && state.inside && state.inert,
    label + " policy modal is named, focused and isolates background", JSON.stringify(state));
  check(state.signed && state.caveat, label + " policy status and payment hold remain visible");
  const audit = await evaluate(client, DOCUMENT_AUDIT + '(' + zoom + ')', false);
  check(audit.failures.length === 0, label + " open policy semantics, reflow, contrast and target sizes", audit.failures.join(' | '));
  for (const direction of [0, 8]) {
    for (let i = 0; i < state.controls + 1; i++) {
      await dispatchKey(client, 'Tab', direction);
      check(await evaluate(client, "document.getElementById('tops-policy-dialog').contains(document.activeElement)", false), label + " policy Tab/Shift+Tab remains inside");
    }
  }
  await dispatchKey(client, 'Escape');
  await waitForExpression(client, "!document.getElementById('tops-policy-dialog')", label + " Escape closes policy", 3000);
  check(await evaluate(client, "document.activeElement.matches('.tops-policy-copy-action') && !document.activeElement.closest('[inert]')", false), label + " policy returns focus and releases background");
  await waitForExpression(client, "((history.state && history.state.tops) || 0) === " + baseDepth, label + " Escape history settles", 3000);
  await dispatchKey(client, 'Enter');
  await waitForExpression(client, "!!document.getElementById('tops-policy-dialog')", label + " policy reopens", 3000);
  await dispatchKey(client, 'Tab');
  await dispatchKey(client, 'Enter');
  await waitForExpression(client, "!document.getElementById('tops-policy-dialog')", label + " close button works", 3000);
  check(await evaluate(client, "document.activeElement.matches('.tops-policy-copy-action')", false), label + " close button restores invoker");
  await waitForExpression(client, "((history.state && history.state.tops) || 0) === " + baseDepth, label + " close history settles", 3000);
  await evaluate(client, "new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))", true);
}

async function runDialogChecks(client) {
  const opened = await evaluate(client, String.raw`(() => {
    const visible = (element) => {
      const rect = element.getBoundingClientRect();
      const style = getComputedStyle(element);
      return rect.width > 0 && rect.height > 0 && style.display !== "none" && style.visibility !== "hidden";
    };
    const name = (element) => String(element.getAttribute("aria-label") || element.title || element.innerText || "").replace(/\s+/g, " ").trim();
    const controls = Array.from(document.querySelectorAll("button,[role=button]")).filter(visible);
    const patterns = [/privacy|about/i, /^more$/i, /feedback/i, /alerts/i];
    let invoker = null;
    for (const pattern of patterns) {
      invoker = controls.find((control) => pattern.test(name(control)));
      if (invoker) break;
    }
    if (!invoker) return { ok: false, reason: "no visible dialog invoker found" };
    invoker.setAttribute("data-a11y-dialog-invoker", "true");
    invoker.focus();
    const invokerName = name(invoker);
    invoker.click();
    return { ok: true, invokerName };
  })()`, false);
  check(opened.ok, "rendered app exposes a dialog flow", opened.reason);
  await waitForExpression(client, "!!Array.from(document.querySelectorAll('[role=dialog],[role=alertdialog]')).find(d => { const r=d.getBoundingClientRect(); const s=getComputedStyle(d); return r.width>0 && r.height>0 && s.display!=='none' && s.visibility!=='hidden'; })", "visible dialog", 5000);

  const dialog = await evaluate(client, String.raw`(() => {
    const visible = (element) => { const r=element.getBoundingClientRect(); const s=getComputedStyle(element); return r.width>0 && r.height>0 && s.display!=="none" && s.visibility!=="hidden"; };
    const node = Array.from(document.querySelectorAll('[role="dialog"],[role="alertdialog"]')).find(visible);
    const ids = String(node && node.getAttribute("aria-labelledby") || "").split(/\s+/).filter(Boolean);
    const labelled = ids.map((id) => document.getElementById(id)).filter(Boolean).map((el) => el.textContent || "").join(" ").trim();
    const name = labelled || String(node && node.getAttribute("aria-label") || "").trim();
    const focusables = node ? Array.from(node.querySelectorAll('a[href],button,input:not([type=hidden]),select,textarea,summary,[tabindex]:not([tabindex="-1"])')).filter(visible) : [];
    return {
      exists: !!node,
      modal: node && node.getAttribute("aria-modal") === "true",
      name,
      focusInside: !!node && node.contains(document.activeElement),
      focusableCount: focusables.length
    };
  })()`, false);
  check(dialog.exists && dialog.modal, "dialog exposes modal semantics");
  check(!!dialog.name, "dialog has an accessible name");
  check(dialog.focusInside, "dialog receives focus on open");
  check(dialog.focusableCount > 0, "dialog contains an operable control");
  await runAboutTabPreferenceChecks(client);

  for (let index = 0; index < Math.min(dialog.focusableCount + 2, 18); index += 1) {
    await dispatchKey(client, "Tab", 0);
    const trapped = await evaluate(client, "(() => { const d=Array.from(document.querySelectorAll('[role=dialog],[role=alertdialog]')).find(x => { const r=x.getBoundingClientRect(); return r.width>0&&r.height>0; }); return !!d && d.contains(document.activeElement); })()", false);
    check(trapped, "modal dialog contains keyboard focus");
  }

  await dispatchKey(client, "Escape", 0);
  await waitForExpression(client, "!Array.from(document.querySelectorAll('[role=dialog],[role=alertdialog]')).some(d => { const r=d.getBoundingClientRect(); const s=getComputedStyle(d); return r.width>0&&r.height>0&&s.display!=='none'&&s.visibility!=='hidden'; })", "Escape closes dialog", 5000);
  const restored = await evaluate(client, String.raw`(() => {
    const active = document.activeElement;
    const invoker = document.querySelector('[data-a11y-dialog-invoker="true"]');
    return {
      ok: !!active && active === invoker,
      active: active ? active.tagName + "|" + String(active.getAttribute("aria-label") || active.innerText || active.title || "").replace(/\s+/g, " ").trim().slice(0, 80) : "none",
      invoker: invoker ? invoker.tagName + "|" + String(invoker.getAttribute("aria-label") || invoker.innerText || invoker.title || "").replace(/\s+/g, " ").trim().slice(0, 80) : "none",
      invokerConnected: !!invoker && document.contains(invoker)
    };
  })()`, false);
  check(restored.ok, "dialog restores focus to its invoker after Escape", JSON.stringify(restored));
  const released = await evaluate(client, "(() => { const b=document.querySelector('button[aria-label*=\"Switch to\"]'); b.focus(); return document.activeElement === b; })()", false);
  check(released, "About releases its focus guard after close");
}

async function run() {
  staticChecks();
  const chromePath = findChrome();
  if (!chromePath) throw new Error("FAIL required rendered automation: no supported local Chrome or Chromium executable found");

  const appServer = createAppServer();
  const proxy = createBlockingProxy();
  let chrome;
  try {
    const ports = await Promise.all([listen(appServer), listen(proxy.server)]);
    const origin = "http://127.0.0.1:" + ports[0];
    chrome = await launchChrome(chromePath, ports[1]);
    const client = chrome.client;
    const externalTargetAttempts = [];
    const browserExceptions = [];
    let interceptionFailure = null;

    client.on("Fetch.requestPaused", function(event) {
      const url = event.request && event.request.url || "";
      const local = url.startsWith(origin + "/") || url === origin || /^(?:about|blob|data):/i.test(url);
      if (!local) externalTargetAttempts.push(url);
      const method = local ? "Fetch.continueRequest" : "Fetch.failRequest";
      const params = local ? { requestId: event.requestId } : { requestId: event.requestId, errorReason: "BlockedByClient" };
      client.send(method, params).catch(function(error) { interceptionFailure = error; });
    });
    client.on("Runtime.exceptionThrown", function(event) {
      const details = event.exceptionDetails || {};
      browserExceptions.push(details.exception && details.exception.description || details.text || "browser exception");
    });

    await Promise.all([
      client.send("Page.enable"),
      client.send("Runtime.enable"),
      client.send("Network.enable"),
      client.send("Fetch.enable", { patterns: [{ urlPattern: "*", requestStage: "Request" }] }),
      client.send("Accessibility.enable")
    ]);
    await client.send("Page.addScriptToEvaluateOnNewDocument", { source: LOCAL_FIXTURE_SCRIPT });
    await client.send("Emulation.setEmulatedMedia", {
      media: "screen",
      features: [
        { name: "prefers-reduced-motion", value: "reduce" },
        { name: "prefers-color-scheme", value: "dark" }
      ]
    });

    const version = await client.send("Browser.getVersion");
    console.log("ARTIFACT index.html sha256=" + digest("index.html"));
    console.log("BROWSER " + (version.product || "unknown") + " " + (version.userAgent || ""));
    console.log("FIXTURE synthetic local state; outbound connections denied before network");

    let auditedRouteScenarios = 0;
    for (const scenario of SCENARIOS) {
      const physicalWidth = scenario.width * scenario.zoom;
      const physicalHeight = scenario.height * scenario.zoom;
      await client.send("Emulation.setDeviceMetricsOverride", {
        width: physicalWidth,
        height: physicalHeight,
        deviceScaleFactor: 1,
        mobile: true,
        screenWidth: physicalWidth,
        screenHeight: physicalHeight,
        screenOrientation: { type: scenario.orientation, angle: scenario.orientation === "portraitPrimary" ? 0 : 90 }
      });
      for (const route of AUDIT_ROUTES) {
        const scenarioRoute = scenario.name + " " + route;
        await client.send("Page.navigate", { url: origin + "/?tool=" + encodeURIComponent(route) + "&a11y_scenario=" + encodeURIComponent(scenario.name) });
        await waitForExpression(
          client,
          "location.href === " + JSON.stringify(origin + "/?tool=" + encodeURIComponent(route) + "&a11y_scenario=" + encodeURIComponent(scenario.name)) + " && document.readyState === 'complete' && !!document.querySelector('#root') && !document.querySelector('#root .seo-content') && !document.body.innerText.includes('Loading error')",
          scenarioRoute + " rendered app",
          12000
        );
        await evaluate(client, "document.documentElement.style.zoom = " + JSON.stringify(String(scenario.zoom)) + "; true", false);
        await delay(120);
        if (route === "navigator") await runNavigatorSurfaceChecks(client, scenarioRoute);
        if (route === "pathway") await runResumeSurfaceChecks(client, scenarioRoute);
        const audit = await evaluate(client, DOCUMENT_AUDIT + "(" + scenario.zoom + ")", false);
        check(
          audit && audit.failures.length === 0,
          scenarioRoute + " semantics, reflow, targets, contrast, orientation, and reduced motion",
          audit && audit.failures ? audit.failures.join(" | ") : "audit returned no evidence"
        );
        // CSS zoom multiplies 100vh in this fixture; use real viewport geometry
        // for document-end checks, while retaining every existing zoom audit.
        if (scenario.zoom === 1) {
          const privacy = await privacyGeometry(client);
          check(privacy.clear, scenarioRoute + " Privacy clears fixed navigation at maximum scroll", JSON.stringify(privacy));
        }
        if (route === "dashboard") await runPolicyDialogChecks(client, scenarioRoute, scenario.zoom);
        auditedRouteScenarios += 1;
        console.log("SCENARIO " + scenarioRoute + " " + JSON.stringify(audit.metrics));
      }
    }
    check(auditedRouteScenarios === SCENARIOS.length * AUDIT_ROUTES.length, "A11Y-NR-05 all configured route scenarios executed", "actual=" + auditedRouteScenarios);

    if (process.env.TOPS_THEME_MATRIX === "1") {
      const paletteRoutes = ["dashboard", "timeline", "reminders", "readiness", "pathway", "vethub", "critical", "vamath", "vapay", "resources", "taxes", "finalpcs", "navigator", "dd214"];
      const paletteFailures = [];
      for (const paletteWidth of [320, 375]) {
      await client.send("Emulation.setDeviceMetricsOverride", { width: paletteWidth, height: 812, deviceScaleFactor: 1, mobile: true });
      for (const palette of ["professional", "tactical"]) {
        await evaluate(client, "localStorage.setItem('tops_theme', " + JSON.stringify(palette) + "); true", false);
        for (const route of paletteRoutes.concat(["/va-math/", "/bdd-timeline/"])) {
          const url = origin + (route.startsWith("/") ? route : "/?tool=" + route);
          await client.send("Page.navigate", { url });
          await waitForExpression(client, "location.href === " + JSON.stringify(url) + " && document.readyState === 'complete' && document.documentElement.getAttribute('data-tops-theme') === " + JSON.stringify(palette) + " && !document.querySelector('#root .seo-content') && !document.body.innerText.includes('Loading error')", "palette " + palette + " " + route, 12000);
          await delay(150);
          if (!route.startsWith("/")) {
            const structure = await evaluate(client, `(() => {
              const mains = [...document.querySelectorAll('main')].filter(e => e.getClientRects().length);
              const main = mains[0];
              const heading = [...document.querySelectorAll('div')].find(e => e.childElementCount === 0 && e.textContent === 'VA COMBINED RATING');
              const ask = document.querySelector('.tops-ask-launcher');
              return { mains: mains.length, nested: !!document.querySelector('main main'), contentLength: main ? main.innerText.length : 0,
                vaFormInside: !!(main && main.contains(document.querySelector('#vaCondName'))),
                headingGap: heading && ask ? heading.getBoundingClientRect().top - ask.getBoundingClientRect().bottom : null };
            })()`, false);
            check(structure.mains === 1 && !structure.nested && structure.contentLength > 30, 'active tool belongs to one main ' + paletteWidth + ' ' + palette + ' ' + route, JSON.stringify(structure));
            if (route === 'vamath') check(structure.vaFormInside && structure.headingGap >= 8 && structure.headingGap <= 24, 'VA Math form in main and no empty spacer ' + paletteWidth + ' ' + palette, JSON.stringify(structure));
            console.log('TOOL STRUCTURE ' + JSON.stringify({width: paletteWidth, theme: palette, route, ...structure}));
          }
          const audit = await evaluate(client, DOCUMENT_AUDIT + "(1, 10000)", false);
          check(audit.failures.length < 10000, "palette audit not truncated " + palette + " " + route);
          const contrastFailures = audit.failures.filter((failure) => failure.startsWith("text contrast "));
          const scopedFailures = audit.failures.filter((failure) => !(route.startsWith("/") && ["no visible navigation landmark", "no programmatic status or alert announcement region exists"].includes(failure)));
          if (scopedFailures.length) paletteFailures.push(paletteWidth + " " + palette + " " + route + ": " + scopedFailures.join(" | "));
          check(audit.metrics.docWidth <= audit.metrics.clientWidth + 1, "PALETTE no horizontal overflow " + paletteWidth + " " + palette + " " + route, JSON.stringify(audit.metrics));
          console.log((contrastFailures.length ? "FAIL" : "PASS") + " PALETTE rendered text contrast " + palette + " " + route + " " + contrastFailures.join(" | "));
          console.log("PALETTE SCOPE text contrast only " + palette + " " + route + " other accessibility findings=" + audit.failures.filter((failure) => !failure.startsWith("text contrast ")).length);
          console.log("PALETTE OTHER " + JSON.stringify({ width: paletteWidth, theme: palette, route, findings: audit.failures.filter((failure) => !failure.startsWith("text contrast ")) }));
          if (route === "readiness" || route === "vethub") {
            if (route === "readiness") {
              await evaluate(client, "document.querySelector('[role=button][aria-expanded]').focus(); true", false);
              await dispatchKey(client, "Enter");
              await waitForExpression(client, "!!document.querySelector('[role=button][aria-expanded=true]')", "readiness keyboard expansion", 3000);
            }
            await evaluate(client, "document.querySelector('[role=checkbox]').focus(); true", false);
            await delay(150);
            const initiallyChecked = await evaluate(client, "document.activeElement.getAttribute('aria-checked')", false);
            check(initiallyChecked === "true" || initiallyChecked === "false", route + " checkbox owns keyboard focus");
            await dispatchKey(client, " ");
            await waitForExpression(client, "document.activeElement.getAttribute('aria-checked') === " + JSON.stringify(initiallyChecked === "true" ? "false" : "true"), route + " Space toggles item", 3000);
            await delay(150);
            const expanded = await evaluate(client, DOCUMENT_AUDIT + "(1, 10000)", false);
            if (expanded.failures.length) paletteFailures.push(paletteWidth + " " + palette + " " + route + " checked/expanded: " + expanded.failures.join(" | "));
            await dispatchKey(client, " ");
            await waitForExpression(client, "document.activeElement.getAttribute('aria-checked') === " + JSON.stringify(initiallyChecked), route + " Space restores initial item state", 3000);
            console.log("PASS keyboard expand/toggle/reverse " + paletteWidth + " " + palette + " " + route);
          }
          if (route === 'dashboard') {
            const savedDates = await evaluate(client, "(() => { const previous = [localStorage.getItem('etsDate'), localStorage.getItem('tops_sep_date')]; const date = new Date(); date.setMonth(date.getMonth() + 6); const value = date.getFullYear() + '-' + String(date.getMonth()+1).padStart(2,'0') + '-' + String(date.getDate()).padStart(2,'0'); localStorage.setItem('etsDate',value); localStorage.setItem('tops_sep_date',value); return previous; })()", false);
            await client.send('Page.navigate', {url});
            await waitForExpression(client, "!!document.querySelector('#tops-home-next-action')", 'seeded Home action', 3000);
            await evaluate(client, "document.querySelector('#tops-home-next-action').focus(); true", false);
            await dispatchKey(client, 'Enter');
            await waitForExpression(client, "!!document.querySelector('main #tops-focused-title') && document.activeElement.id === 'tops-focused-title'", 'Home opens focused reminder inside main and completes scheduled focus', 3000);
            const focused = await evaluate(client, "({count: document.querySelectorAll('main').length, nested: !!document.querySelector('main main'), ownsFocus: document.activeElement.id === 'tops-focused-title'})", false);
            check(focused.count === 1 && !focused.nested && focused.ownsFocus, 'focused reminder has one main and heading focus ' + paletteWidth + ' ' + palette, JSON.stringify(focused));
            const focusedAudit = await evaluate(client, DOCUMENT_AUDIT + '(1, 10000)', false);
            check(focusedAudit.failures.length === 0, 'focused reminder full audit ' + paletteWidth + ' ' + palette, focusedAudit.failures.join(' | '));
            await evaluate(client, "['etsDate','tops_sep_date'].forEach((key,index) => { const value = " + JSON.stringify(savedDates) + "[index]; if(value === null) localStorage.removeItem(key); else localStorage.setItem(key,value); }); true", false);
            await client.send('Page.navigate', {url});
            await waitForExpression(client, "location.href === " + JSON.stringify(url) + " && document.readyState === 'complete' && !!document.querySelector('main.content-area') && !document.querySelector('#tops-focused-title')", 'return Home for screenshot', 3000);
          }
          if (process.env.TOPS_THEME_EVIDENCE_DIR && ["dashboard", "navigator", "vamath", "/bdd-timeline/"].includes(route)) {
            const shot = await client.send("Page.captureScreenshot", { format: "png" });
            fs.mkdirSync(process.env.TOPS_THEME_EVIDENCE_DIR, { recursive: true });
            fs.writeFileSync(path.join(process.env.TOPS_THEME_EVIDENCE_DIR, paletteWidth + "-" + palette + "-" + route.replaceAll("/", "") + ".png"), Buffer.from(shot.data, "base64"));
          }
        }
      }
      }
      await evaluate(client, "localStorage.setItem('tops_theme', 'professional'); true", false);
      check(paletteFailures.length === 0, "all app routes pass full rendered audit; static guides omit inapplicable navigation/live-status requirements", paletteFailures.join("\n"));
    }

    await client.send("Emulation.setDeviceMetricsOverride", {
      width: 375,
      height: 667,
      deviceScaleFactor: 1,
      mobile: true,
      screenWidth: 375,
      screenHeight: 667,
      screenOrientation: { type: "portraitPrimary", angle: 0 }
    });
    await client.send("Page.navigate", { url: origin + "/?tool=dashboard&a11y_interaction=1" });
    await waitForExpression(client, "document.readyState === 'complete' && !document.querySelector('#root .seo-content')", "interaction fixture", 12000);
    await delay(100);
    await runPrivacyClearanceMatrix(client, origin);
    await runKeyboardChecks(client);
    await runDialogChecks(client);

    const axTree = await client.send("Accessibility.getFullAXTree");
    const unnamedInteractive = (axTree.nodes || []).filter(function(node) {
      const role = node.role && node.role.value;
      const name = node.name && node.name.value;
      return /^(?:button|checkbox|combobox|link|menuitem|radio|searchbox|slider|switch|tab|textbox)$/.test(role || "") && !String(name || "").trim();
    });
    check(unnamedInteractive.length === 0, "browser accessibility tree has no unnamed interactive nodes", "count=" + unnamedInteractive.length);
    if (interceptionFailure) throw interceptionFailure;
    check(browserExceptions.length === 0, "rendered automation has no uncaught browser exceptions", browserExceptions.join(" | "));
    check(externalTargetAttempts.length === 0, "rendered app attempts no external provider network", externalTargetAttempts.join(" | "));
    console.log("NETWORK target external attempts=0; blocking proxy contacts=" + proxy.attempts.length);
    console.log("SCOPE local browser automation only; manual assistive-technology and hosted release acceptance remain untested");
    console.log("LOCAL AUTOMATION PASS");
  } finally {
    await stopChrome(chrome);
    await Promise.all([closeServer(appServer), closeServer(proxy.server)]);
  }
}

run().catch(function(error) {
  console.error(error && error.stack ? error.stack : String(error));
  process.exitCode = 1;
});
