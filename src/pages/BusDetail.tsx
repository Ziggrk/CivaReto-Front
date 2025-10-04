import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom'; 
import { Bus } from '../models/Bus';
import { changeBusStatus, fetchBusById } from '../api/BusService';

interface RouteParams {
    id: string; 
}

export default function BusDetail() {
    const { id } = useParams() as { id: string };
    const [bus, setBus] = React.useState<Bus | null>(null);
    const [isLoading, setIsLoading] = React.useState(true);
    const [error, setError] = React.useState<string | null>(null);

    useEffect(() => {
        const loadBus = async () => {
            setIsLoading(true);
            setError(null);

            try {
                const data = await fetchBusById(id);
                setBus(data);
            } catch (err) {
                if (err instanceof Error) {
                    setError(`Error al cargar el bus: ${err.message}`);
                } else {
                    setError("Ocurrió un error desconocido.");
                }
            } finally {
                setIsLoading(false);
            }
        };

        loadBus();
    }, [id]);

    const handleStatusChange = async () => {
        if (!bus) return;

        try {
            await changeBusStatus(bus.id);
            setBus((prevBus) => (prevBus ? { ...prevBus, active: !prevBus.active } : null));
        } catch (err) {
            alert('Fallo al cambiar el estado del bus.');
            console.error(err);
        }
    };

    if (isLoading) {
        return (
            <div className="p-8 text-center text-xl text-gray-600">
                Cargando detalles del bus...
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

    if (!bus) {
        return (
            <div className="p-8 text-center text-xl text-gray-500">
                No se encontró el bus.
            </div>
        );
    }

    return (
        <div className='flex flex-row justify-between items-center p-8 bg-white shadow-lg rounded-lg'>
            <div>
                <p className="text-base text-gray-500 mb-2">
                    Creado desde {new Date(bus.createdDate).getDay()} de {new Date(bus.createdDate).toLocaleString('default', { month: 'long' })} de {new Date(bus.createdDate).getFullYear()}
                </p>
                <h1 className="text-6xl font-extrabold mb-4 text-indigo-800">
                    Ruta {bus.busNumber}
                </h1>
                <p className='text-base text-gray-500 mb-4'>
                    Numero de identificación
                    <span className="font-mono text-gray-500 ml-2 p-1 bg-gray-100 rounded">
                        {id}
                    </span>
                </p>
                <p className='text-xl text-black'>Marca del vehiculo: {bus.brand.name}</p>
                <div
                onClick={() => handleStatusChange()} 
                className={`rounded-2xl inline-flex 
                    flex flex-col items-center justify-center
                    outline outline-2 outline-offset-4 
                    px-[5rem] py-2 font-semibold mt-6
                    cursor-pointer hover:shadow-lg hover:scale-[1.02] transition-transform duration-200
                    ${bus.active
                        ? "outline-[#3BA5FF] text-[#3BA5FF] bg-[#BAE0FF]"
                        : "outline-[#FF3636] text-[#FF3636] bg-[#FFB8B8]"
                    }`}
            >
                {bus.active ? "Activo" : "Inactivo"}
            </div>
            </div>
            <div className='text-5xl font-bold text-black border border-black border-2'>
                <div className={`h-4 ${
                    parseInt(bus.plate.substring(4)) >= 950 &&
                    parseInt(bus.plate.substring(4)) <= 969
                    ? 'bg-[#ce581c]' : 'bg-[#810081]'}`}></div>
                <p className='px-2'>{bus.plate}</p>
            </div>
        </div>
    );
}