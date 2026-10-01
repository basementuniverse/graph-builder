import type { vec2 } from '@basementuniverse/vec';
import { PortSide, PortType } from '../enums';
import type { PortPulseRuntimeState } from './effects';
import type { EdgeTheme, PortTheme } from './theme';

export type PortLayout =
  | { type: 'auto' }
  // pixel offset along the side, from its start corner
  | { type: 'absolute'; offset: number }
  // 0..1 fraction along the side, from its start corner
  | { type: 'relative'; fraction: number };

export type Port<TPortData = unknown> = {
  id: string;
  label?: string;
  type: PortType;
  side: PortSide;
  layout?: PortLayout;
  theme?: Partial<PortTheme>;
  edgeTheme?: Partial<EdgeTheme>;

  /**
   * Allow this input port to accept more than one incoming edge.
   *
   * Overrides the builder's `allowMultipleIncomingEdges` option for this port.
   * Has no effect on output ports, which always accept multiple edges.
   */
  allowMultipleIncomingEdges?: boolean;
  data?: TPortData;
};

export type PortRef = {
  nodeId: string;
  portId: string;
};

export type PortState = {
  position: vec2;
  direction: vec2;
  hovered: boolean;
  connectable: boolean;
  invalidReason: string | null;
  pulseEffect?: PortPulseRuntimeState;
};
