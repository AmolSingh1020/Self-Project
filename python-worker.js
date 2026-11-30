/* ByteQuest Python judge: isolated Pyodide execution + AST requirements + output tests. */
"use strict";
const PYODIDE_VERSION = "0.27.7";
const PYODIDE_BASE = "https://cdn.jsdelivr.net/pyodide/v" + PYODIDE_VERSION + "/full/";
let pyodidePromise = null;

async function loadPython() {
  if (!pyodidePromise) {
    importScripts(PYODIDE_BASE + "pyodide.js");
    pyodidePromise = loadPyodide({ indexURL: PYODIDE_BASE });
  }
  return pyodidePromise;
}

function normalizeOutput(value) {
  return String(value == null ? "" : value).replace(/\r\n/g, "\n").replace(/\s+$/g, "");
}

function validateCodeStructure(pyodide, sourceCode, requirements) {
  if (!requirements.length) return [];
  pyodide.globals.set("__bytequest_source", sourceCode);
  pyodide.globals.set("__bytequest_rules", JSON.stringify(requirements));
  const result = pyodide.runPython(`
import ast
import json
_tree = ast.parse(__bytequest_source)
_rules = json.loads(__bytequest_rules)
_nodes = list(ast.walk(_tree))
_assigned = set()
_loaded = set()
_calls = {}
_methods = set()
_function_defs = set()
_node_types = set()
_operators = set()

for _node in _nodes:
    if isinstance(_node, ast.Name):
        if isinstance(_node.ctx, (ast.Store, ast.Param)):
            _assigned.add(_node.id)
        elif isinstance(_node.ctx, ast.Load):
            _loaded.add(_node.id)
    if isinstance(_node, (ast.Assign, ast.AnnAssign, ast.NamedExpr)):
        _targets = _node.targets if isinstance(_node, ast.Assign) else [_node.target]
        for _target in _targets:
            for _child in ast.walk(_target):
                if isinstance(_child, ast.Name):
                    _assigned.add(_child.id)
    if isinstance(_node, ast.Call):
        if isinstance(_node.func, ast.Name):
            _calls[_node.func.id] = _calls.get(_node.func.id, 0) + 1
        elif isinstance(_node.func, ast.Attribute):
            _methods.add(_node.func.attr)
            _calls[_node.func.attr] = _calls.get(_node.func.attr, 0) + 1
    if isinstance(_node, (ast.FunctionDef, ast.AsyncFunctionDef)):
        _function_defs.add(_node.name)
    _node_types.add(type(_node).__name__)
    if isinstance(_node, (ast.operator, ast.cmpop, ast.unaryop, ast.boolop)):
        _operators.add(type(_node).__name__)

_issues = []
for _rule in _rules:
    _kind = _rule.get("type")
    _name = _rule.get("name", "")
    _count = int(_rule.get("count", 1))
    _ok = False
    if _kind == "assign_name":
        _ok = _name in _assigned
    elif _kind == "load_name":
        _ok = _name in _loaded
    elif _kind == "call_function":
        _ok = _calls.get(_name, 0) >= _count
    elif _kind == "node_type":
        _ok = _name in _node_types
    elif _kind == "function_named":
        _ok = _name in _function_defs
    elif _kind == "operator":
        _ok = _name in _operators
    elif _kind == "method_call":
        _ok = _name in _methods
    if not _ok:
        _issues.append(_rule.get("message") or ("Required code element missing: " + str(_name)))
_issues
`);
  const proxy = result.toJs();
  result.destroy();
  pyodide.globals.delete("__bytequest_source");
  pyodide.globals.delete("__bytequest_rules");
  return Array.from(proxy);
}

self.onmessage = async event => {
  const message = event.data || {};
  if (message.type === "init") {
    try {
      await loadPython();
      self.postMessage({ type: "ready" });
    } catch (error) {
      self.postMessage({ type: "load-error", error: String(error && error.stack || error) });
    }
    return;
  }
  if (message.type !== "run-tests") return;

  const started = Date.now();
  try {
    const pyodide = await loadPython();
    const sourceCode = String(message.code || "");
    await pyodide.loadPackagesFromImports(sourceCode);
    let validationIssues = [];
    try {
      validationIssues = validateCodeStructure(pyodide, sourceCode, Array.isArray(message.requirements) ? message.requirements : []);
    } catch (error) {
      validationIssues = ["Python structure check: " + String(error && error.message || error)];
    }

    const testCases = Array.isArray(message.tests) && message.tests.length
      ? message.tests
      : [{ name: "Manual run", stdin: "", expectedOutput: null }];
    const results = [];
    for (let index = 0; index < testCases.length; index += 1) {
      const testCase = testCases[index] || {};
      let stdout = "";
      let stderr = "";
      let errorText = "";
      pyodide.setStdout({ batched: text => { stdout += text; } });
      pyodide.setStderr({ batched: text => { stderr += text; } });
      const suppliedInput = String(testCase.stdin || "");
      const normalizedInput = suppliedInput && !suppliedInput.endsWith("\n") ? suppliedInput + "\n" : suppliedInput;
      const inputBytes = new TextEncoder().encode(normalizedInput);
      let inputPosition = 0;
      pyodide.setStdin({ stdin: () => inputPosition < inputBytes.length ? inputBytes[inputPosition++] : null });
      try {
        const isolatedExecution = "exec(compile(" + JSON.stringify(sourceCode) +
          ", '<bytequest>', 'exec'), {'__name__': '__main__'})";
        await pyodide.runPythonAsync(isolatedExecution);
      } catch (error) {
        errorText = String(error && error.message || error);
      } finally {
        pyodide.setStdin({ stdin: () => null });
      }
      const expectedOutput = testCase.expectedOutput == null ? null : String(testCase.expectedOutput);
      const outputMatches = expectedOutput == null ? null : normalizeOutput(stdout) === normalizeOutput(expectedOutput);
      const passed = expectedOutput == null ? null : (!errorText && outputMatches && validationIssues.length === 0);
      results.push({ name: String(testCase.name || ("Test " + (index + 1))), stdin: suppliedInput, expectedOutput, stdout, stderr, error: errorText, passed });
      if (errorText) break;
    }
    self.postMessage({ type: "test-results", results, validationIssues, manual: Boolean(message.manual), elapsed: Date.now() - started });
  } catch (error) {
    self.postMessage({
      type: "test-results",
      results: [{ name: "Runner error", stdin: "", expectedOutput: null, stdout: "", stderr: "", error: String(error && error.stack || error), passed: false }],
      validationIssues: [],
      manual: false,
      elapsed: Date.now() - started
    });
  }
};
