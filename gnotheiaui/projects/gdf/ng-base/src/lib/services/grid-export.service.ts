import { AgGridComponent } from '../components/grid/ag-grid.component';

export abstract class GridExportService {
  public abstract exportData(grid: AgGridComponent): void;
}
