export type ModuleStatus = 'active' | 'planned';

export interface HealthResponse {
  status: 'ok';
  service: string;
  version: string;
  phase: string;
  environment: string;
  timestamp_utc: string;
  uptime_seconds: number;
}

export interface PipelineModuleStatus {
  id: string;
  phase: number;
  name: string;
  status: ModuleStatus;
  description: string;
}

export interface SystemInfoResponse {
  service: string;
  version: string;
  phase: string;
  attribution: string;
  cern_reference_url: string;
  python_version: string;
  platform: string;
  api_docs_url: string;
  scientific_packages_installed: Record<string, boolean>;
  modules: PipelineModuleStatus[];
  scientific_notice: string;
}

export type ConnectionState = 'checking' | 'connected' | 'offline';
