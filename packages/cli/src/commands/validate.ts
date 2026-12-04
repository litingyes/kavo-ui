import { hasErrors, validateBundle } from '@kavo-ui/knowledge';
import { defineCommand } from 'citty';
import pc from 'picocolors';
import { printIssue } from '../format';
import { loadKnowledge } from '../knowledge';

export const validateCommand = defineCommand({
  meta: {
    name: 'validate',
    description: 'Validate manifests, evidence and quality gates',
  },
  args: {
    json: {
      type: 'boolean',
      description: 'Print validation results as JSON',
    },
    trace: {
      type: 'boolean',
      description: 'Require every behavior testId to appear in a declared test file',
    },
    strict: {
      type: 'boolean',
      description: 'Treat warnings as errors',
    },
  },
  run({ args }) {
    const { bundle, repositoryRoot, isKavoRepository } = loadKnowledge();

    if (!isKavoRepository) {
      console.error(
        pc.yellow('`kavo validate` validates the Kavo repository, not a consuming project.'),
      );
      console.error(
        pc.dim(
          "Run the consuming project's typecheck and tests instead; project-level validation is not shipped yet.",
        ),
      );
      process.exitCode = 1;
      return;
    }

    const results = validateBundle(bundle, {
      root: repositoryRoot,
      trace: Boolean(args.trace),
      strict: Boolean(args.strict),
    });

    if (args.json) {
      console.log(JSON.stringify(results, null, 2));
      if (hasErrors(results)) process.exitCode = 1;
      return;
    }

    for (const result of results) {
      const issues = result.issues;
      const errorCount = issues.filter((issue) => issue.level === 'error').length;
      const warningCount = issues.filter((issue) => issue.level === 'warning').length;
      const status = errorCount > 0 ? pc.red('failed') : pc.green('ok');

      console.log(
        `${pc.bold(result.id)} ${pc.dim(`(${result.kind}, ${result.status})`)} — ${status}`,
      );

      for (const issue of issues) {
        console.log(`  ${printIssue(issue.level, `${issue.code}: ${issue.message}`)}`);
      }

      if (args.trace) {
        console.log(
          `  ${pc.dim('trace:')} ${result.trace.found.length} found, ${result.trace.missing.length} missing`,
        );
        if (result.trace.missing.length > 0) {
          console.log(`  ${pc.red(`missing: ${result.trace.missing.join(', ')}`)}`);
        }
      }

      if (errorCount === 0 && warningCount === 0) {
        console.log(`  ${pc.green('all checks passed')}`);
      }
      console.log('');
    }

    if (hasErrors(results)) {
      console.error(pc.red('Validation failed.'));
      process.exitCode = 1;
    } else {
      console.log(pc.green('Validation passed.'));
    }
  },
});
