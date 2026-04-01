
export type Status =
  | "Pending"
  | "Approved"
  | "Rejected";

export interface Club {
  id: number;
  name: string;
  founded: string;
  leader: string;
  active: boolean;
}

export interface Application {
  id: number;
  name: string;
  email: string;
  clubId: number;
  status: Status;
}
