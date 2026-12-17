import type {
    FullConfig,
    FullResult,
    Reporter,
    Suite,
    TestCase,
    TestResult,
    TestStep,
} from '@playwright/test/reporter';
import * as fs from 'node:fs';
import * as path from 'node:path';

type TestStatus = 'passed' | 'failed' | 'skipped' | 'timedOut' | 'interrupted';

interface StepReport {
    title: string;
    duration: number;
    status: 'passed' | 'failed';
    error?: string;
    screenshots: { name: string; path: string }[];
}

interface TestReport {
    title: string;
    file: string;
    line: number;
    duration: number;
    status: TestStatus;
    retry: number;
    steps: StepReport[];
    error?: string;
    stack?: string;
}

class CustomReporter implements Reporter {
    private readonly tests = new Map<string, TestReport>();
    private readonly reportDirectory = path.resolve(process.cwd(), 'custom-report');
    private attachmentCounter = 0;

    onBegin(_config: FullConfig, _suite: Suite): void {
        this.tests.clear();
        this.attachmentCounter = 0;
    }

    onTestBegin(test: TestCase): void {
        this.tests.set(test.id, {
            title: test.title,
            file: path.relative(process.cwd(), test.location.file).replace(/\\/g, '/'),
            line: test.location.line,
            duration: 0,
            status: 'interrupted',
            retry: 0,
            steps: [],
        });
    }

    onStepEnd(test: TestCase, _result: TestResult, step: TestStep): void {
        if (step.category !== 'test.step') {
            return;
        }

        const report = this.tests.get(test.id);
        if (!report) {
            return;
        }

        const screenshots = step.attachments.flatMap(attachment => {
            if (attachment.contentType !== 'image/png') {
                return [];
            }

            const fileName = `attachment-${++this.attachmentCounter}.png`;
            const destination = path.join(this.reportDirectory, 'attachments', fileName);
            fs.mkdirSync(path.dirname(destination), { recursive: true });

            if (attachment.path) {
                fs.copyFileSync(attachment.path, destination);
            } else if (attachment.body) {
                fs.writeFileSync(destination, attachment.body);
            } else {
                return [];
            }

            return [{ name: attachment.name, path: `attachments/${fileName}` }];
        });

        report.steps.push({
            title: step.title,
            duration: step.duration,
            status: step.error ? 'failed' : 'passed',
            error: step.error?.message,
            screenshots,
        });
    }

    onTestEnd(test: TestCase, result: TestResult): void {
        const report = this.tests.get(test.id) ?? {
            title: test.title,
            file: path.relative(process.cwd(), test.location.file).replace(/\\/g, '/'),
            line: test.location.line,
            duration: 0,
            status: 'interrupted' as const,
            retry: 0,
            steps: [],
        };

        report.duration = result.duration;
        report.status = result.status;
        report.retry = result.retry;
        report.error = result.error?.message;
        report.stack = result.error?.stack;
        this.tests.set(test.id, report);
    }

    onEnd(_result: FullResult): void {
        const tests = Array.from(this.tests.values());
        const reportFile = path.join(this.reportDirectory, 'index.html');
        fs.mkdirSync(this.reportDirectory, { recursive: true });

        const data = JSON.stringify(tests).replace(/</g, '\\u003c');
        fs.writeFileSync(reportFile, this.renderHtml(data), 'utf8');
        console.log(`Custom HTML report: ${reportFile}`);
    }

    private renderHtml(tests: string): string {
        return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Playwright Custom Report</title>
  <style>
    :root { color-scheme: light; font-family: system-ui, sans-serif; color: #172033; background: #f4f6fa; }
    body { margin: 0; padding: 32px; }
    main { max-width: 1000px; margin: auto; }
    h1 { margin: 0 0 8px; }
    .summary, .test { background: white; border: 1px solid #e1e6ef; border-radius: 10px; }
    .summary { display: flex; gap: 24px; flex-wrap: wrap; padding: 16px 20px; margin: 20px 0; }
    .test { padding: 18px 20px; margin: 12px 0; }
    .meta, .step-meta { color: #586174; font-size: 14px; }
    .step { border-top: 1px solid #edf0f5; padding: 10px 0; }
    .step-title { font-weight: 600; }
    .step img { display: block; max-width: 100%; max-height: 480px; margin-top: 10px; border-radius: 6px; }
    .error { white-space: pre-wrap; color: #a12622; background: #fff3f2; padding: 12px; border-radius: 6px; overflow-wrap: anywhere; }
    .passed { color: #137547; } .failed, .timedOut, .interrupted { color: #b42318; } .skipped { color: #8a5a00; }
  </style>
</head>
<body>
  <main>
    <h1>Playwright Custom Report</h1>
    <div id="summary" class="summary"></div>
    <div id="tests"></div>
  </main>
  <script>
    const tests = ${tests};
    const summary = document.querySelector('#summary');
    const testList = document.querySelector('#tests');
    const counts = {
      total: tests.length,
      passed: tests.filter(test => test.status === 'passed').length,
      failed: tests.filter(test => ['failed', 'timedOut', 'interrupted'].includes(test.status)).length,
      skipped: tests.filter(test => test.status === 'skipped').length
    };

    for (const [label, value] of Object.entries(counts)) {
      const item = document.createElement('div');
      item.textContent = label[0].toUpperCase() + label.slice(1) + ': ' + value;
      summary.append(item);
    }

    for (const test of tests) {
      const card = document.createElement('article');
      card.className = 'test';

      const heading = document.createElement('h2');
      heading.className = test.status;
      heading.textContent = test.status.toUpperCase() + ' — ' + test.title;
      card.append(heading);

      const meta = document.createElement('p');
      meta.className = 'meta';
      meta.textContent = test.file + ':' + test.line + ' · ' + test.duration + ' ms · retry ' + test.retry;
      card.append(meta);

      for (const step of test.steps) {
        const row = document.createElement('div');
        row.className = 'step';
        const title = document.createElement('div');
        title.className = 'step-title ' + step.status;
        title.textContent = (step.status === 'passed' ? '✓ ' : '✗ ') + step.title;
        row.append(title);
        const stepMeta = document.createElement('div');
        stepMeta.className = 'step-meta';
        stepMeta.textContent = step.duration + ' ms';
        row.append(stepMeta);
        for (const screenshot of step.screenshots) {
          const image = document.createElement('img');
          image.src = screenshot.path;
          image.alt = screenshot.name;
          row.append(image);
        }
        if (step.error) {
          const error = document.createElement('pre');
          error.className = 'error';
          error.textContent = step.error;
          row.append(error);
        }
        card.append(row);
      }

      if (test.error) {
        const error = document.createElement('pre');
        error.className = 'error';
        error.textContent = test.error + (test.stack ? '\\n' + test.stack : '');
        card.append(error);
      }
      testList.append(card);
    }
  </script>
</body>
</html>`;
    }
}

export default CustomReporter;
