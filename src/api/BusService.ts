import { Bus } from "../models/Bus";
import { BusSummaryPage } from "../models/BusSummaryPages";

const API_BASE_URL = 'http://localhost:8080/api'; 

export async function fetchBusList(page: number, size: number): Promise<BusSummaryPage> {
    const url = `${API_BASE_URL}/bus?page=${page}&size=${size}`;
    
    const response = await fetch(url);
    
    if (!response.ok) {
        throw new Error('Fallo al cargar la lista de buses.');
    }
    
    return response.json();
}

export async function fetchBusById(id: string): Promise<Bus> {
    const url = `${API_BASE_URL}/bus/${id}`;
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error('Fallo al cargar los detalles del bus.');
    }
    const data = await response.json();
    return data;
}

export async function changeBusStatus(id: number): Promise<Bus> {
    const url = `${API_BASE_URL}/bus/${id}/toggle-status`;
    const response = await fetch(url, {
        method: 'POST'
    });
    if (!response.ok) {
        throw new Error('Fallo al cambiar el estado del bus.');
    }
    return response.json();
}