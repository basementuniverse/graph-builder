import type { CameraOptions } from '@basementuniverse/camera';
import type { vec2 } from '@basementuniverse/vec';
import type { Edge } from './edge';
import type { EdgeDashEffectConfig, EdgeDotEffectConfig, GraphBuilderEffectsOptions, GraphBuilderEffectsOptionsInput, GraphEffectChannel, PortPulseEffectConfig } from './effects';
import type { Node } from './node';
import type { Port } from './port';
import { EdgeTheme, GraphBuilderTheme } from './theme';
export type GraphBuilderCapabilities = {
    createNodes?: boolean;
    createEdges?: boolean;
    deleteNodes?: boolean;
    deleteEdges?: boolean;
    resizeNodes?: boolean;
    moveNodes?: boolean;
};
export type EdgeConnectionValidationResult = {
    allowed: boolean;
    reason?: string;
};
export type GraphBuilderOptions<TNodeData = unknown, TEdgeData = unknown, TPortData = unknown> = {
    gridSize?: number;
    snapToGrid?: boolean;
    showGrid?: boolean;
    panKey?: string;
    camera?: Partial<CameraOptions>;
    autoStart?: boolean;
    theme?: Partial<GraphBuilderTheme>;
    effects?: GraphBuilderEffectsOptionsInput;
    callbacks?: GraphBuilderCallbacks;
    capabilities?: GraphBuilderCapabilities;
    allowSelfConnection?: boolean;
    allowMultipleIncomingEdges?: boolean;
    multiSelect?: boolean;
    pixelRatio?: number;
    canConnectPorts?: (params: {
        fromNode: Node<TNodeData, TPortData>;
        fromPort: Port<TPortData>;
        toNode: Node<TNodeData, TPortData>;
        toPort: Port<TPortData>;
        edge?: Edge<TEdgeData>;
    }) => EdgeConnectionValidationResult;
    resolveEdgeTheme?: (params: {
        fromNode: Node<TNodeData, TPortData>;
        fromPort: Port<TPortData>;
        toNode: Node<TNodeData, TPortData>;
        toPort: Port<TPortData>;
        data?: TEdgeData;
    }) => Partial<EdgeTheme> | undefined;
};
export type RequiredGraphBuilderOptions<TNodeData, TEdgeData, TPortData> = {
    gridSize: number;
    snapToGrid: boolean;
    showGrid: boolean;
    panKey: string;
    autoStart: boolean;
    allowSelfConnection: boolean;
    allowMultipleIncomingEdges: boolean;
    multiSelect: boolean;
    pixelRatio?: number;
    canConnectPorts?: GraphBuilderOptions<TNodeData, TEdgeData, TPortData>['canConnectPorts'];
    resolveEdgeTheme?: GraphBuilderOptions<TNodeData, TEdgeData, TPortData>['resolveEdgeTheme'];
    camera: Partial<CameraOptions>;
    theme: GraphBuilderTheme;
    effects: GraphBuilderEffectsOptions;
    callbacks: GraphBuilderCallbacks;
    capabilities: Required<GraphBuilderCapabilities>;
};
export type GridDrawContext = {
    position: vec2;
    gridSize: number;
};
export type NodeFrameDrawContext = {
    node: Node;
    position: vec2;
    size: vec2;
    hovered: boolean;
    selected: boolean;
};
export type NodeContentDrawContext = {
    node: Node;
    position: vec2;
    size: vec2;
    hovered: boolean;
    selected: boolean;
};
export type DeleteButtonDrawContext = {
    node: Node;
    position: vec2;
    size: vec2;
    hovered: boolean;
};
export type ResizeHandleDrawContext = {
    node: Node;
    position: vec2;
    size: vec2;
    hovered: boolean;
};
export type PortDrawContext = {
    node: Node | null;
    port: Port | null;
    position: vec2;
    direction: vec2;
    hovered: boolean;
    connectable: boolean;
    invalidReason: string | null;
    isPreview: boolean;
};
export type EdgeDrawContext = {
    edge: Edge;
    from: vec2;
    to: vec2;
    fromDirection: vec2;
    toDirection: vec2;
    hovered: boolean;
};
export type EdgePreviewDrawContext = {
    from: vec2;
    to: vec2;
    fromDirection: vec2;
    toDirection: vec2;
};
export type SelectionBoxDrawContext = {
    position: vec2;
    size: vec2;
    start: vec2;
    end: vec2;
    nodeIds: string[];
};
export type EdgeDashEffectDrawContext = {
    edge: Edge;
    channel: GraphEffectChannel;
    from: vec2;
    to: vec2;
    fromDirection: vec2;
    toDirection: vec2;
    phase: number;
    config: EdgeDashEffectConfig;
};
export type EdgeDotEffectDrawContext = {
    edge: Edge;
    channel: GraphEffectChannel;
    id: string;
    position: vec2;
    direction: vec2;
    progress: number;
    config: EdgeDotEffectConfig;
};
export type PortPulseEffectDrawContext = {
    node: Node;
    port: Port;
    channel: GraphEffectChannel;
    id: string;
    position: vec2;
    progress: number;
    radius: number;
    opacity: number;
    config: PortPulseEffectConfig;
};
export type GraphBuilderCallbackRenderMode = 'replace' | 'overlay';
export type GraphBuilderRenderCallbackName = 'drawGridDot' | 'drawNodeFrame' | 'drawNodeContent' | 'drawDeleteButton' | 'drawResizeHandle' | 'drawPort' | 'drawEdge' | 'drawEdgePreview' | 'drawSelectionBox' | 'drawEdgeDashEffect' | 'drawEdgeDotEffect' | 'drawPortPulseEffect';
export type GraphBuilderCallbackRenderModes = Partial<Record<GraphBuilderRenderCallbackName, GraphBuilderCallbackRenderMode>>;
export type GraphBuilderRenderCallback<TDrawContext> = (context: CanvasRenderingContext2D, drawContext: TDrawContext, drawDefault: () => void) => void | boolean;
export type GraphBuilderCallbacks = {
    renderModes?: GraphBuilderCallbackRenderModes;
    drawGridDot?: GraphBuilderRenderCallback<GridDrawContext>;
    drawNodeFrame?: GraphBuilderRenderCallback<NodeFrameDrawContext>;
    drawNodeContent?: GraphBuilderRenderCallback<NodeContentDrawContext>;
    drawDeleteButton?: GraphBuilderRenderCallback<DeleteButtonDrawContext>;
    drawResizeHandle?: GraphBuilderRenderCallback<ResizeHandleDrawContext>;
    drawPort?: GraphBuilderRenderCallback<PortDrawContext>;
    drawEdge?: GraphBuilderRenderCallback<EdgeDrawContext>;
    drawEdgePreview?: GraphBuilderRenderCallback<EdgePreviewDrawContext>;
    drawSelectionBox?: GraphBuilderRenderCallback<SelectionBoxDrawContext>;
    drawEdgeDashEffect?: GraphBuilderRenderCallback<EdgeDashEffectDrawContext>;
    drawEdgeDotEffect?: GraphBuilderRenderCallback<EdgeDotEffectDrawContext>;
    drawPortPulseEffect?: GraphBuilderRenderCallback<PortPulseEffectDrawContext>;
};
//# sourceMappingURL=builder.d.ts.map