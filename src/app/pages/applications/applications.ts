import { Component } from '@angular/core';
import { Table } from '../../components/table/table';
import { COLUMN_DEFINITIONS, IApplication } from '../../interfaces/table';

@Component({
  imports: [Table],
  selector: 'app-applications',
  styleUrl: './applications.css',
  templateUrl: './applications.html',
})
export class Applications {
  columns = COLUMN_DEFINITIONS;

  protected readonly tableData: IApplication[] = [
    {
      id: '1',
      company: 'Liksi',
      role: 'Développeur Fullstack',
      status: 'Offer',
      workMode: 'Hybrid',
      appliedOn: '2023-01-18',
      nextStep: '2023-02-11',
    },
    {
      id: '2',
      company: 'CapGemini',
      role: 'Développeur Angular',
      status: 'Rejected',
      workMode: 'Hybrid',
      appliedOn: '2023-11-28',
      nextStep: null,
    },
  ];
}
