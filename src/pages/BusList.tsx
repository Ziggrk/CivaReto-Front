import React, { useState, useEffect } from 'react';
import CardBus from '../components/CardBus';
import { fetchBusList } from '../api/BusService';
import { BusSummaryPage } from '../models/BusSummaryPages';

export default function BusList() {
    const [pageData, setPageData] = useState<BusSummaryPage | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    
    //Paginación
    const [page, setPage] = useState(0); 
    const [size] = useState(10);        

    useEffect(() => {
        const loadBuses = async () => {
            setIsLoading(true);
            setError(null);
            
            try {
                const data = await fetchBusList(page, size);
                
                setPageData(data); 
                
            } catch (err) {
                if (err instanceof Error) {
                    setError(`Error al cargar los buses: ${err.message}`);
                } else {
                    setError("Ocurrió un error desconocido.");
                }
            } finally {
                setIsLoading(false);
            }
        };

        loadBuses();
        
    }, [page, size]); 

    if (isLoading) {
        return (
            <div className="p-8 text-center text-xl text-gray-600">
                Cargando lista de buses... 
            </div>
        );
    }

    if (error) {
        return (
            <div className="p-8 text-center text-xl text-red-600 border border-red-300 bg-red-50 rounded-lg">
                ❌ {error}
            </div>
        );
    }
    
    // Si no hay contenido después de la carga
    if (!pageData || pageData.content.length === 0) {
        return (
            <div className="p-8 text-center text-xl text-gray-500">
                No se encontraron buses en el sistema.
            </div>
        );
    }


    return (
        <div className="p-4">
            <h1 className="text-4xl font-extrabold mb-8 text-indigo-800">Rutas Disponibles</h1>
            
            <div className="space-y-6">
                {pageData.content.map((bus) => (
                    <CardBus key={bus.id} bus={bus} />
                ))}
            </div>
            
            <div className="flex justify-center items-center mt-10 space-x-4">
                <button
                    onClick={() => setPage(page - 1)}
                    disabled={page === 0}
                    className="px-4 py-2 bg-indigo-500 text-white rounded-lg disabled:opacity-50 hover:bg-indigo-600 transition"
                >
                    Anterior
                </button>

                <span className="text-lg font-semibold text-gray-700">
                    Página {page + 1} de {pageData.totalPages}
                </span>

                <button
                    onClick={() => setPage(page + 1)}
                    disabled={page === pageData.totalPages - 1}
                    className="px-4 py-2 bg-indigo-500 text-white rounded-lg disabled:opacity-50 hover:bg-indigo-600 transition"
                >
                    Siguiente
                </button>
            </div>
            
        </div>
    );
}