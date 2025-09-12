# OWASP Guardian

OWASP Guardian is a Visual Studio Code extension that brings security scanning directly into your development workflow. It helps you write more secure Python code by identifying potential vulnerabilities in real-time, based on the widely recognized OWASP Top 10.

This extension is the companion to a security-focused toolkit for software developers, designed to seamlessly integrate security into the development process.

## Features

*   **Real-time Security Scanning**: Automatically scans your Python files for security vulnerabilities as you save them.
*   **OWASP Top 10 Focused**: Uses the `p/owasp-top-ten` Semgrep ruleset to detect the most critical security risks.
*   **Inline Diagnostics**: Displays vulnerabilities directly in your code with clear, actionable messages, helping you fix them quickly.
*   **Powered by Semgrep**: Leverages the fast and powerful Semgrep static analysis engine for deep code analysis.
*   **Manual Scanning**: A command is available to trigger a scan on the current file at any time.

![OWASP Guardian in action](../CCT-Dublin-Capstone/images/vscode-example.png)

## How it Works

OWASP Guardian activates whenever you open a Python file. It uses the [Semgrep](https://semgrep.dev/) command-line tool in the background to scan your code against the `p/owasp-top-ten` ruleset. When a potential vulnerability is found, the extension highlights the corresponding code and creates a diagnostic report in the "Problems" panel.

The extension runs a scan automatically whenever you save a Python file, providing immediate feedback on your changes.

## Requirements

For the extension to work, you must have [Semgrep](https://semgrep.dev/) installed and available in your system's PATH.

You can install it with pip:

```bash
pip install semgrep
```

Or follow the official installation instructions at [semgrep.dev/docs/getting-started](https://semgrep.dev/docs/getting-started/).

## Known Issues

*   The analysis is performed by the Semgrep CLI, which may introduce a slight delay in displaying diagnostics after saving a file, especially for large files.

## Release Notes

### 1.0.0

*   Initial release of OWASP Guardian.
*   Real-time Python scanning using Semgrep.
*   Integration with the OWASP Top 10 ruleset.
*   Automatic scanning on save.
