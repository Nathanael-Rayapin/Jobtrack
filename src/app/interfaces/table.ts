export type IsoDateString = string;

export interface IColumnDef<T> {
    headerText: string;
    field?: keyof T;
    type?: 'text' | 'date';
    dateFormat?: string;
}

export interface IApplication {
    id: string;
    company: string;
    role: string;
    status: 'Applied' | 'Interview' | 'Rejected' | 'Offer';
    workMode: 'Remote' | 'Hybrid' | 'On-site';
    appliedOn: IsoDateString;
    nextStep: IsoDateString | null;
}

export const COLUMN_DEFINITIONS: IColumnDef<IApplication>[] = [
    { headerText: 'Company', field: 'company' },
    { headerText: 'Role', field: 'role' },
    { headerText: 'Status', field: 'status' },
    { headerText: 'Work mode', field: 'workMode' },
    { headerText: 'Applied on', field: 'appliedOn', type: 'date' },
    { headerText: 'Next step', field: 'nextStep', type: 'date', dateFormat: 'MMM d' },
];