
export interface IPageState<RouteParams = any, QueryParams = any, RouteData = any> {
  routeParams?: RouteParams;
  queryParams?: QueryParams;
  routeData?: RouteData;
  dirty?: boolean;
}

export interface IPaging {
  pageSize: number;
  currentPage: number;
  recordsCount: number | null
}

export interface RestState<RestItem = any> {
  data: RestItem[];
  paging: IPaging;
  query?: string;
  sort?: string;
  loading?: boolean;
  detail?: RestItem;
  useResolveSvcCtx?: boolean;
  closeOnNew?: boolean;
  useSpringPagination?: boolean;
  jsonSchemaValidation?: boolean;
}

export interface UseSpringPagination<RestItem = any> {
  content: RestItem[];
  empty: boolean;
  first: boolean;
  last: boolean;
  number: number;
  numberOfElements: number;
  pageable: {
    offset: number;
    pageNumber: number;
    pageSize: number;
    paged: boolean;
    sort: {
      empty: boolean;
      sorted: boolean;
      unsorted: boolean;
    }
  };
  size: number;
  sort: {
    empty: boolean;
    sorted: boolean;
    unsorted: boolean
  };
  totalElements: number;
  totalPages: number;
}

export interface IRestReadComponentStore {
  pageChange: (number) => void;
  pageSizeChange: (number) => void;
  sortChange: (string) => void;
  reload: () => void;
  loadRecordsCount: () => void;
}

export interface IEditRow {
  fields: any[];
  width: number;
}

type Mode = 'new' | 'edit' | 'detail' | 'closed';

export interface FormEditorState<S = any> {
  mode: Mode;
  /** Detail is in readonly mode */
  readOnly?: boolean;
  /** whether we have uncofirmed form (edit or delete) */
  isEditing?: boolean;  // dupicit info of mode, but used a lot, so rather than getter
  formValue: S;
  formOrig?: S;
  selectedRowIndex?: number;
}

export interface IPageState<RouteParams = any, QueryParams = any> {
  routeParams?: RouteParams;
  queryParams?: QueryParams;
  dirty?: boolean;
}
