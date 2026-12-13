export interface IGridPaging {
  pageSize: number;
  currentPage: number;
  recordsCount: number | null
}

export interface IActivityAction {
  buttonColor?: string;
  code: string;
  name: string;
  saveEntity?: boolean;
  promptQuestion?: string;
}

export interface IActivity {
  entityId?: string;
  code: string;
  processId: string;
  dueDate?: string;
  priority?: number;
  status?: { name: string; code: string; };
  processType?: { name: string };
  _revision?: { created?: { date: string } }
}
