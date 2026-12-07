import type { FlowSpec, FlowStep } from '@bookchaowalit/ui-flow-diagram';
import { pseoService } from '@/lib/pseo';
import { FileSearch, Map as MapIcon, Milestone, Network } from '@lucide/icons';

// The service workflow as a moving diagram. The captions are the pSEO workflow steps, so both pages stay in sync.
const names = ['Decision gate', 'Dependencies', 'Evidence', 'Project map'];
// Lucide icons (ISC), one per step
const icons = [Milestone, Network, FileSearch, MapIcon];

export const serviceFlow: FlowSpec = {
  nodes: names.map((name, index) => ({ id: `step-${index}`, name, col: index, row: 0, icon: icons[index] })),
  steps: pseoService.workflow.map((text, index): FlowStep =>
    index === 0
      ? { edges: [], nodes: ['step-0'], text }
      : { edges: [[`step-${index - 1}`, `step-${index}`]], text, carry: { icon: icons[index - 1] } },
  ),
};
