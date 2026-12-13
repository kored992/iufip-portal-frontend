import type { Requirement, RequirementsResponse } from "../types";

// PROVISIONAL TYPES - Pending contract review per handoff doc
let MOCK_REQUIREMENTS: Requirement[] = [
  {
    id: "r1",
    name: "High School Transcript",
    description: "Official transcript from your previous institution.",
    isMandatory: true,
    allowedFileTypes: ["pdf"],
    maxSizeMB: 5,
    createdAt: new Date().toISOString(),
  },
  {
    id: "r2",
    name: "Passport Photograph",
    description: "Recent passport-sized photograph with a white background.",
    isMandatory: true,
    allowedFileTypes: ["jpg", "png"],
    maxSizeMB: 2,
    createdAt: new Date().toISOString(),
  },
];

export const requirementsService = {
  async list(): Promise<RequirementsResponse> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return { data: MOCK_REQUIREMENTS, total: MOCK_REQUIREMENTS.length };
  },

  async create(data: Omit<Requirement, "id" | "createdAt">): Promise<Requirement> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const newReq: Requirement = {
      ...data,
      id: Math.random().toString(36).substring(7),
      createdAt: new Date().toISOString(),
    };
    MOCK_REQUIREMENTS = [...MOCK_REQUIREMENTS, newReq];
    return newReq;
  },

  async remove(id: string): Promise<void> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    MOCK_REQUIREMENTS = MOCK_REQUIREMENTS.filter((r) => r.id !== id);
  }
};
