export interface Requirement {
  id: string;
  name: string;
  description: string;
  isMandatory: boolean;
  allowedFileTypes: string[]; // e.g., ["pdf", "jpg"]
  maxSizeMB: number;
  createdAt: string;
}

export interface RequirementsResponse {
  data: Requirement[];
  total: number;
}
