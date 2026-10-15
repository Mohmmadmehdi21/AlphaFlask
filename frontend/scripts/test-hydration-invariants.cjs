/**
 * Test Suite: React Hydration Invariants & SSR Safety
 *
 * Prevents hydration mismatch regressions by enforcing:
 * 1. Deterministic initial state (no Math.random(), dynamic Date in JSX, or unhandled timezone drift)
 * 2. Proper isolation of browser-only APIs (sessionStorage, localStorage, window, navigator) to useEffect/callbacks
 * 3. Valid HTML hierarchy in JSX (no block elements inside <p>, no nested interactive elements)
 * 4. Deterministic server rendering of shared layout and navigation components
 * 5. Preservation of branding constants and copyright year stability
 */

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const ts = require("typescript");
const React = require("react");
const ReactDOMServer = require("react-dom/server");

const frontendRoot = path.resolve(__dirname, "..");

// Helper to transpile and load TS/TSX modules in Node
function loadTsModule(relativePath, mocks = {}) {
  const filename = path.join(frontendRoot, relativePath);
  const source = fs.readFileSync(filename, "utf8");
  const compiled = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
      jsx: ts.JsxEmit.React,
      esModuleInterop: true,
    },
  }).outputText;

  const Module = require("node:module");
  const instance = new Module(filename, module);
  instance.filename = filename;
  instance.paths = Module._nodeModulePaths(path.dirname(filename));
  const originalLoad = Module._load;

  Module._load = function (request, parent, isMain) {
    if (Object.hasOwn(mocks, request)) return mocks[request];
    if (request.startsWith("@/")) {
      const aliasPath = request.slice(2);
      // Attempt .ts, .tsx, or index
      const candidates = [
        path.join(frontendRoot, aliasPath + ".ts"),
        path.join(frontendRoot, aliasPath + ".tsx"),
        path.join(frontendRoot, aliasPath, "index.ts"),
        path.join(frontendRoot, aliasPath, "index.tsx"),
      ];
      for (const cand of candidates) {
        if (fs.existsSync(cand)) {
          return loadTsModule(path.relative(frontendRoot, cand), mocks);
        }
      }
    }
    return originalLoad.call(this, request, parent, isMain);
  };

  try {
    instance._compile(compiled, filename);
    return instance.exports;
  } finally {
    Module._load = originalLoad;
  }
}

// Recursively find all ts and tsx files in given directories
function findSourceFiles(dirs) {
  const files = [];
  for (const dir of dirs) {
    const fullDir = path.join(frontendRoot, dir);
    if (!fs.existsSync(fullDir)) continue;
    function walk(curr) {
      for (const entry of fs.readdirSync(curr, { withFileTypes: true })) {
        const fullPath = path.join(curr, entry.name);
        if (entry.isDirectory()) {
          walk(fullPath);
        } else if (/\.(tsx|ts)$/.test(entry.name) && !entry.name.endsWith(".d.ts")) {
          files.push(fullPath);
        }
      }
    }
    walk(fullDir);
  }
  return files;
}

test("1. BRAND Constant - Deterministic Copyright Year", () => {
  const brandPath = path.join(frontendRoot, "lib/constants/brand.ts");
  const source = fs.readFileSync(brandPath, "utf8");
  
  // Verify BRAND.copyrightYear is explicitly defined and a valid 4-digit number
  assert.match(
    source,
    /copyrightYear:\s*\d{4}/,
    "BRAND must define an explicit numeric copyrightYear to prevent runtime/timezone hydration drift"
  );

  const brandModule = loadTsModule("lib/constants/brand.ts");
  assert.ok(brandModule.BRAND, "BRAND object should be exported");
  assert.strictEqual(typeof brandModule.BRAND.copyrightYear, "number");
  assert.ok(brandModule.BRAND.copyrightYear >= 2024 && brandModule.BRAND.copyrightYear <= 2030);
});

test("2. Footer Component - SSR Determinism without suppressHydrationWarning", () => {
  const footerPath = path.join(frontendRoot, "components/layout/Footer.tsx");
  const source = fs.readFileSync(footerPath, "utf8");

  // Invariant: Footer must NOT evaluate dynamic new Date().getFullYear() directly in render
  assert.doesNotMatch(
    source,
    /new\s+Date\(\)\.getFullYear\(\)/,
    "Footer.tsx must not call dynamic new Date().getFullYear() in JSX render body"
  );

  // Invariant: Footer must NOT use suppressHydrationWarning to conceal mismatch
  assert.doesNotMatch(
    source,
    /suppressHydrationWarning/,
    "Footer.tsx must not use suppressHydrationWarning; it must render deterministically"
  );

  // Invariant: Footer must reference BRAND.copyrightYear
  assert.match(
    source,
    /BRAND\.copyrightYear/,
    "Footer.tsx must reference BRAND.copyrightYear for deterministic SSR and hydration"
  );

  // Mock dependencies for SSR rendering test
  const mocks = {
    "next/link": ({ href, children, ...props }) => React.createElement("a", { href, ...props }, children),
    "next/image": ({ src, alt, ...props }) => React.createElement("img", { src, alt, ...props }),
    "lucide-react": new Proxy({}, {
      get: (_, prop) => (props) => React.createElement("svg", { "data-icon": prop, ...props }),
    }),
  };

  const footerModule = loadTsModule("components/layout/Footer.tsx", mocks);
  const Footer = footerModule.Footer;
  assert.ok(typeof Footer === "function", "Footer should be a valid React component");

  const html = ReactDOMServer.renderToString(React.createElement(Footer));
  assert.ok(html.includes("AlphaFlask"), "Rendered HTML must contain brand name");
  assert.ok(html.includes("2026"), "Rendered HTML must contain brand copyright year");
  assert.ok(html.includes("All rights reserved."), "Rendered HTML must contain copyright statement");
  assert.doesNotMatch(html, /undefined|NaN|\[object Object\]/);
});

test("3. Scheduling Brief Storage - Client-Mount Isolation", () => {
  const schedulingPath = path.join(frontendRoot, "lib/scheduling.ts");
  const schedSource = fs.readFileSync(schedulingPath, "utf8");

  // Verify sessionStorage access is guarded by typeof window checks
  assert.match(
    schedSource,
    /typeof window === ["']undefined["']/,
    "scheduling.ts must guard sessionStorage calls against SSR execution"
  );

  const bookACallPath = path.join(frontendRoot, "components/scheduling/BookACallPageContent.tsx");
  const bookSource = fs.readFileSync(bookACallPath, "utf8");

  // Verify consumeBookingBriefSession is only called inside useEffect
  const useEffectIndex = bookSource.indexOf("useEffect(");
  const consumeIndex = bookSource.indexOf("consumeBookingBriefSession()");
  assert.ok(useEffectIndex !== -1, "BookACallPageContent must contain useEffect");
  assert.ok(consumeIndex !== -1, "BookACallPageContent must consume booking brief session");
  assert.ok(
    consumeIndex > useEffectIndex,
    "consumeBookingBriefSession must be invoked inside useEffect to protect SSR hydration"
  );

  // Initial brief state must be null to guarantee identical server and initial client markup
  assert.match(
    bookSource,
    /const \[briefContext, setBriefContext\] = useState<.*?>\(null\)/,
    "BookACallPageContent must initialize briefContext as null during initial render"
  );
});

test("4. Insights Link Copy - User Action Isolation", () => {
  const insightPath = path.join(frontendRoot, "components/insights/InsightDetailClient.tsx");
  const insightSource = fs.readFileSync(insightPath, "utf8");

  // Verify navigator.clipboard is only inside handleCopyLink
  const handlerIndex = insightSource.indexOf("handleCopyLink");
  const clipboardIndex = insightSource.indexOf("navigator.clipboard");
  assert.ok(handlerIndex !== -1);
  assert.ok(clipboardIndex !== -1);
  assert.ok(clipboardIndex > handlerIndex);

  // Ensure no window/document calls exist directly in the render body
  const returnIndex = insightSource.indexOf("return (");
  const renderPortion = insightSource.slice(returnIndex);
  assert.doesNotMatch(
    renderPortion,
    /(?:window|document|localStorage|sessionStorage)\./,
    "InsightDetailClient JSX return tree must not read browser globals directly"
  );
});

test("5. AST Scan - No Browser Globals in Component Top-Level Body", () => {
  const files = findSourceFiles(["components", "app"]);
  const violations = [];

  for (const file of files) {
    const rel = path.relative(frontendRoot, file);
    // Exclude API routes, scripts, metadata sitemaps
    if (rel.startsWith("app\\api") || rel.startsWith("app/api") || rel.includes("sitemap")) continue;

    const source = fs.readFileSync(file, "utf8");
    const sourceFile = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true);

    function visit(node, inHookOrCallback = false) {
      let isInsideSafeBlock = inHookOrCallback;

      // Check if entering useEffect, useCallback, useMemo, or event handler function
      if (
        ts.isCallExpression(node) &&
        node.expression &&
        ts.isIdentifier(node.expression) &&
        ["useEffect", "useLayoutEffect", "useCallback"].includes(node.expression.text)
      ) {
        isInsideSafeBlock = true;
      }

      // Check if function or arrow function is an event handler or callback
      if (
        ts.isFunctionDeclaration(node) ||
        ts.isFunctionExpression(node) ||
        ts.isArrowFunction(node)
      ) {
        if (node.name && ts.isIdentifier(node.name) && /^(handle|on)[A-Z]/.test(node.name.text)) {
          isInsideSafeBlock = true;
        } else if (
          node.parent &&
          ts.isVariableDeclaration(node.parent) &&
          node.parent.name &&
          ts.isIdentifier(node.parent.name) &&
          /^(handle|on)[A-Z]/.test(node.parent.name.text)
        ) {
          isInsideSafeBlock = true;
        }
      }

      // Check if inside `if (typeof window !== "undefined")` or similar guard
      if (ts.isIfStatement(node)) {
        const cond = node.expression.getText(sourceFile);
        if (/typeof\s+window\s*!==\s*["']undefined["']/.test(cond)) {
          // Then statement is safe against SSR
          ts.forEachChild(node.thenStatement, (child) => visit(child, true));
          if (node.elseStatement) {
            ts.forEachChild(node.elseStatement, (child) => visit(child, inHookOrCallback));
          }
          return;
        }
      }

      // Detect unsafe browser API access in render path
      if (!isInsideSafeBlock && ts.isPropertyAccessExpression(node)) {
        const text = node.getText(sourceFile);
        if (
          /^(window\.(innerWidth|innerHeight|location|localStorage|sessionStorage)|localStorage\.|sessionStorage\.|document\.)/.test(text)
        ) {
          // Check if parent has typeof window !== 'undefined' guard
          violations.push({
            file: rel,
            line: sourceFile.getLineAndCharacterOfPosition(node.getStart(sourceFile)).line + 1,
            expression: text,
          });
        }
      }

      ts.forEachChild(node, (child) => visit(child, isInsideSafeBlock));
    }

    visit(sourceFile);
  }

  assert.strictEqual(
    violations.length,
    0,
    `Found unsafe browser API access during SSR render body:\n${JSON.stringify(violations, null, 2)}`
  );
});

test("6. AST Scan - Valid HTML Structure (No Block Elements in <p>)", () => {
  const files = findSourceFiles(["components", "app"]);
  const blockTags = new Set([
    "div", "section", "article", "p", "ul", "ol", "li",
    "h1", "h2", "h3", "h4", "h5", "h6", "table", "form", "blockquote"
  ]);

  const nestingViolations = [];

  for (const file of files) {
    const rel = path.relative(frontendRoot, file);
    if (rel.startsWith("app\\api") || rel.startsWith("app/api")) continue;

    const source = fs.readFileSync(file, "utf8");
    const sourceFile = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);

    function checkJsx(node, inPTag = false) {
      if (ts.isJsxElement(node)) {
        const tagName = node.openingElement.tagName.getText(sourceFile);
        if (inPTag && blockTags.has(tagName)) {
          nestingViolations.push({
            file: rel,
            line: sourceFile.getLineAndCharacterOfPosition(node.getStart(sourceFile)).line + 1,
            violation: `<${tagName}> nested inside <p>`,
          });
        }
        const nowInP = tagName === "p";
        node.children.forEach((child) => checkJsx(child, inPTag || nowInP));
      } else if (ts.isJsxSelfClosingElement(node)) {
        const tagName = node.tagName.getText(sourceFile);
        if (inPTag && blockTags.has(tagName)) {
          nestingViolations.push({
            file: rel,
            line: sourceFile.getLineAndCharacterOfPosition(node.getStart(sourceFile)).line + 1,
            violation: `<${tagName} /> nested inside <p>`,
          });
        }
      } else {
        ts.forEachChild(node, (child) => checkJsx(child, inPTag));
      }
    }

    checkJsx(sourceFile);
  }

  assert.strictEqual(
    nestingViolations.length,
    0,
    `Found invalid HTML nesting (<p> containing block elements):\n${JSON.stringify(nestingViolations, null, 2)}`
  );
});

test("7. AST Scan - No Nested Interactive Elements (<a> in <a>, <button> in <button>)", () => {
  const files = findSourceFiles(["components", "app"]);
  const interactiveViolations = [];

  for (const file of files) {
    const rel = path.relative(frontendRoot, file);
    if (rel.startsWith("app\\api") || rel.startsWith("app/api")) continue;

    const source = fs.readFileSync(file, "utf8");
    const sourceFile = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);

    function checkInteractive(node, insideAnchor = false, insideButton = false) {
      if (ts.isJsxElement(node)) {
        const tagName = node.openingElement.tagName.getText(sourceFile);
        const isAnchor = tagName === "a" || tagName === "Link";
        const isButton = tagName === "button" || tagName === "Button";

        if (insideAnchor && isAnchor) {
          interactiveViolations.push({
            file: rel,
            line: sourceFile.getLineAndCharacterOfPosition(node.getStart(sourceFile)).line + 1,
            violation: `Nested anchor/link: <${tagName}> inside anchor/Link`,
          });
        }
        if (insideButton && isButton) {
          interactiveViolations.push({
            file: rel,
            line: sourceFile.getLineAndCharacterOfPosition(node.getStart(sourceFile)).line + 1,
            violation: `Nested button: <${tagName}> inside button`,
          });
        }

        node.children.forEach((child) =>
          checkInteractive(child, insideAnchor || isAnchor, insideButton || isButton)
        );
      } else {
        ts.forEachChild(node, (child) => checkInteractive(child, insideAnchor, insideButton));
      }
    }

    checkInteractive(sourceFile);
  }

  assert.strictEqual(
    interactiveViolations.length,
    0,
    `Found invalid interactive element nesting:\n${JSON.stringify(interactiveViolations, null, 2)}`
  );
});

test("8. SVG & UI Identifiers - Deterministic useId usage", () => {
  const ctaPath = path.join(frontendRoot, "components/sections/CTASection.tsx");
  const ctaSource = fs.readFileSync(ctaPath, "utf8");

  // Invariant: CTASection uses React.useId for SVG pattern ID to maintain hydration stability
  assert.match(
    ctaSource,
    /useId\(\)/,
    "CTASection must use React 18 useId() for SVG pattern ID instead of Math.random or manual counters"
  );
  assert.match(
    ctaSource,
    /fill=\{`url\(#\$\{patternId\}\)`\}/,
    "CTASection must bind SVG pattern ID deterministically using matching fill url"
  );
});
