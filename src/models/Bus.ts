import { Brand } from "./Brand";

export interface Bus {
    id: number;
    busNumber: number;
    plate: string;
    createdDate: string;
    brand: Brand;
    active: boolean;
}