export type ID = string;

export type UserStatus = "ACTIVE" | "INACTIVE" | "SUSPENDED";
export type TokenStatus = "ACTIVE" | "SPENT" | "EXPIRED";
export type ModelStatus = "ACTIVE" | "INACTIVE";
export type SkillStatus = "ACTIVE" | "INACTIVE";

export type User = {
  id: ID;
  email: string;
  passwordHash: string;
  fullName: string;
  status: UserStatus;
  createdAt: Date;
  updatedAt: Date;
};

export type Skill = {
  id: ID;
  name: string;
  description: string;
  pricePerUnit: number;
  status: SkillStatus;
  createdAt: Date;
  updatedAt: Date;
};

export type Model = {
  id: ID;
  name: string;
  description: string;
  pricePerUnit: number;
  status: ModelStatus;
  createdAt: Date;
  updatedAt: Date;
};

