export type Phase = {
  id: string;
  title: string;
  description: string;
  focus: string;
  practices: string[];
  checklist: string[];
};

export const phases: Phase[] = [
  {
    id: 'plan',
    title: 'Plan',
    description: 'Define goals, scope, and backlog items for the product and pipeline.',
    focus: 'Requirements, architecture, and sprint planning.',
    practices: ['Gather stakeholder feedback', 'Define user stories', 'Create a roadmap'],
    checklist: ['Review objectives', 'Identify metrics', 'Draft a plan'],
  },
  {
    id: 'code',
    title: 'Code',
    description: 'Develop the React app, implement features, and keep source control clean.',
    focus: 'Version control and maintainable code.',
    practices: ['Use Git branches', 'Write tests', 'Document components'],
    checklist: ['Commit frequently', 'Review PRs', 'Keep code modular'],
  },
  {
    id: 'build',
    title: 'Build',
    description: 'Compile and package the application for deployment.',
    focus: 'Automation, reproducibility, and artifact generation.',
    practices: ['Automate builds', 'Use CI pipelines', 'Verify outputs'],
    checklist: ['Run build command', 'Capture build artifacts', 'Check logs'],
  },
  {
    id: 'test',
    title: 'Test',
    description: 'Validate functionality, catch regression, and ensure quality.',
    focus: 'Unit tests, integration tests, and validation.',
    practices: ['Write automated tests', 'Run CI test jobs', 'Validate behavior'],
    checklist: ['Run test suite', 'Check coverage', 'Inspect failures'],
  },
  {
    id: 'release',
    title: 'Release',
    description: 'Publish the application to a delivery environment.',
    focus: 'Versioning and deployment readiness.',
    practices: ['Tag releases', 'Build release artifacts', 'Prepare deployment'],
    checklist: ['Update version', 'Confirm deployment targets', 'Document release notes'],
  },
  {
    id: 'operate',
    title: 'Operate',
    description: 'Monitor production, respond to incidents, and keep the service healthy.',
    focus: 'Monitoring, observability, and reliability.',
    practices: ['Set up metrics', 'Monitor uptime', 'Respond to alerts'],
    checklist: ['Review dashboards', 'Track incidents', 'Improve stability'],
  },
  {
    id: 'feedback',
    title: 'Feedback',
    description: 'Collect human and system feedback to improve the next cycle.',
    focus: 'Learning, optimization, and continuous improvement.',
    practices: ['Analyze telemetry', 'Gather user feedback', 'Refine goals'],
    checklist: ['Review metrics', 'Capture lessons learned', 'Plan improvements'],
  },
];
