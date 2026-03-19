export interface Member {
  id?: number;
  name: string;
  agreed: boolean;
}

export interface Clause {
  id?: number;
  content: string;
}

export interface Agreement {
  id: number;
  team_name: string;
  members: Member[];
  clauses: Clause[];
  created_at: string;
}
