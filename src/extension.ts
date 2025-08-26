import * as vscode from "vscode";
import { execFile } from "child_process";
import { promisify } from "util";

const pexecFile = promisify(execFile);

let diagnosticCollection: vscode.DiagnosticCollection;

export function activate(context: vscode.ExtensionContext) {
  diagnosticCollection = vscode.languages.createDiagnosticCollection("owaspGuardian");
  context.subscriptions.push(diagnosticCollection);

  // Command to manually scan
  const disposable = vscode.commands.registerCommand("owaspGuardian.scanFile", () => {
    const editor = vscode.window.activeTextEditor;
    if (editor) {
      runSemgrep(editor.document);
    }
  });

  context.subscriptions.push(disposable);

  // Auto-scan on save
  vscode.workspace.onDidSaveTextDocument(doc => runSemgrep(doc));
}

async function runSemgrep(document: vscode.TextDocument) {
  if (document.languageId !== "python") {
    return;
  }

  try {
    // Run semgrep with OWASP rules (adjust path or registry as needed)
    const { stdout } = await pexecFile("semgrep", [
      "--config",
      "p/owasp-top-ten",
      "--json",
      "--quiet",
      document.fileName
    ]);

    const result = JSON.parse(stdout);
    const diagnostics: vscode.Diagnostic[] = [];

    for (const finding of result.results || []) {
      const start = new vscode.Position(finding.start.line - 1, finding.start.col - 1);
      const end = new vscode.Position(finding.end.line - 1, finding.end.col);
      const range = new vscode.Range(start, end);

      const diagnostic = new vscode.Diagnostic(
        range,
        `[${finding.check_id}] ${finding.extra.message}`,
        vscode.DiagnosticSeverity.Error
      );

      diagnostic.source = "Semgrep/OWASP";
      diagnostics.push(diagnostic);
    }

    diagnosticCollection.set(document.uri, diagnostics);
  } catch (err: any) {
    console.error("Semgrep failed:", err.message || err);
    vscode.window.showErrorMessage(`Semgrep failed: ${err.message || err}`);
  }
}

export function deactivate() {
  if (diagnosticCollection) {
    diagnosticCollection.dispose();
  }
}
