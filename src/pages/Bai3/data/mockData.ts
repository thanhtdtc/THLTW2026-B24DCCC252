
import { Club, Application } from "../types";

export const clubs: Club[] = [
  {
    id: 1,
    name: "CLB IT",
    founded: "2020-01-01",
    leader: "Nguyễn Văn A",
    active: true,
  },
];

export const applications: Application[] = [
  {
    id: 1,
    name: "Trần Văn B",
    email: "b@gmail.com",
    clubId: 1,
    status: "Pending",
  },
];
