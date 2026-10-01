export type NodeTheme = {
  // Node frame
  nodeFillColor: string;
  nodeSelectedFillColor: string;
  nodeBorderColor: string;
  nodeHoveredBorderColor: string;
  nodeBorderWidth: number;
  nodeBorderRadius: number;
  nodePadding: number;

  // Node label
  showNodeLabel: boolean;
  nodeLabelColor: string;
  nodeLabelFont: string;

  // Delete button
  deleteButtonColor: string;
  deleteButtonHoveredColor: string;
  deleteButtonLineWidth: number;

  // Resize handle
  resizeHandleColor: string;
  resizeHandleHoveredColor: string;
  resizeHandleLineWidth: number;
};

export type PortTheme = {
  portRadius: number;
  portCutoutRadius: number;
  portFillColor: string;
  portHoveredFillColor: string;
  portInvalidFillColor: string;
  portBorderColor: string;
  portHoveredBorderColor: string;
  portInvalidBorderColor: string;
  portBorderWidth: number;
  portHoverRingColor: string;
  portInvalidRingColor: string;
  portHoverRingLineWidth: number;
  portHoverRingRadius: number;

  // Port label
  showPortLabel: boolean;
  portLabelOffset: number;
  portLabelColor: string;
  portLabelFont: string;

  // Direction arrow
  showPortArrows: boolean;
  portArrowSize: number;
  portArrowColor: string;
  portArrowOffset: number;

  // Port pulse effect
  portPulseColor: string;
  portPulseLineWidth: number;
  portPulseFromRadius: number;
  portPulseToRadius: number;
  portPulseMaxOpacity: number;
};

export type EdgeTheme = {
  // Edge
  edgeColor: string;
  edgeHoveredColor: string;
  edgeLineWidth: number;
  edgeHoverOutlineColor: string;
  edgeHoverOutlineLineWidth: number;

  // Direction arrow
  showEdgeArrows: boolean;
  edgeArrowSize: number;
  edgeArrowColor: string;
  edgeArrowOffset: number;

  // Edge preview (drawn while creating an edge)
  edgePreviewColor: string;
  edgePreviewLineWidth: number;
  edgePreviewOutlineColor: string;
  edgePreviewOutlineLineWidth: number;

  // Edge dashed flow effect
  edgeDashColor: string;
  edgeDashLineWidth: number;

  // Edge moving dot effect
  edgeDotColor: string;
  edgeDotRadius: number;
  edgeDotOpacity: number;
};

export type SelectionBoxTheme = {
  selectionBoxFillColor: string;
  selectionBoxBorderColor: string;
  selectionBoxBorderWidth: number;
  selectionBoxBorderRadius: number;

  /**
   * Line dash pattern for the selection box border (see
   * `CanvasRenderingContext2D.setLineDash`); use an empty array for a solid
   * border
   */
  selectionBoxBorderDash: number[];
};

export type GraphBuilderTheme = {
  // Background
  backgroundColor: string;

  // Grid
  gridDotColor: string;
  gridDotLineWidth: number;
} & NodeTheme &
  PortTheme &
  EdgeTheme &
  SelectionBoxTheme;
