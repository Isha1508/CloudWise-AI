export interface UtilizationMetrics {
  cpu: number;
  memory: number;
  disk: number;
  network: number;
  aiConfidence: number;
}

export interface CloudNodeData {
  id: string;
  label: string;
  icon: string;
  color: string;
  value: number;
  x: number;
  y: number;
}

export interface NodeProps {
  node: CloudNodeData;
  selected?: boolean;
  onClick?: (id: string) => void;
}

export interface ConnectionProps {
  from: {
    x: number;
    y: number;
  };
  to: {
    x: number;
    y: number;
  };
  animated?: boolean;
  delay?: number;
  color?: string;
}

export interface MetricsPanelProps {
  metrics: UtilizationMetrics;
  history?: UtilizationMetrics[];
}

export interface NetworkCanvasProps {
  metrics: UtilizationMetrics;
}