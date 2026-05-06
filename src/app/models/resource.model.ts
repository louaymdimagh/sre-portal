export type ResourceStatus = 'Online' | 'Offline' | 'Error' | 'Starting' | 'Stopping';
export type ResourceType = 'VM' | 'Container' | 'Database' | 'LoadBalancer' | 'Storage' | 'Network';
export type Environment = 'Production' | 'Staging' | 'Development';

export interface Resource {
  id: number;
  name: string;
  type: ResourceType;
  status: ResourceStatus;
  cpuUsage: number;      // percentage 0-99
  memoryUsage: number;   // GB
  region: string;
  environment: Environment;
}
