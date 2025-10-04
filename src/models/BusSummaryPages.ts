import { Bus } from "./Bus";

export interface BusSummaryPage {
    content: Bus[]; 
    totalPages: number;
    totalElements: number;
    number: number;
    first: boolean;
    last: boolean;
    empty: boolean;
}