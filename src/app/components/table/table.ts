import { Component, input } from '@angular/core';
import { IColumnDef } from '../../interfaces/table';
import { DatePipe } from '@angular/common';

@Component({
  imports: [DatePipe],
  selector: 'app-table',
  styleUrl: './table.css',
  templateUrl: './table.html',
})
export class Table<T> {
  columns = input<IColumnDef<T>[]>([]);
  tableData = input<T[]>([]);

  protected toDateInput(value: unknown): string | Date | null {
    return typeof value === 'string' || value instanceof Date ? value : null;
  }
}
