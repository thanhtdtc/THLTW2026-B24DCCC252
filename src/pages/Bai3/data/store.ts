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
  club: string;
  status: string;
  note?: string;
}

export interface Member {
  id: number;
  name: string;
  email: string;
  club: string;
}

// ===== DATA CHUNG =====

export let clubs: Club[] = [
  {
    id: 1,
    name: "CLB IT",
    founded: "2020-01-01",
    leader: "Nguyễn Văn A",
    active: true,
  },
];

export let applications: Application[] = [
  {
    id: 1,
    name: "Nguyễn Văn B",
    email: "b@gmail.com",
    club: "CLB IT",
    status: "Pending",
  },
];

export let members: Member[] = [];

// ===== UPDATE FUNCTIONS =====

export const setClubs = (data: Club[]) => {
  clubs = data;
};

export const setApplications = (
  data: Application[]
) => {
  applications = data;
};

export const setMembers = (
  data: Member[]
) => {
  members = data;
};