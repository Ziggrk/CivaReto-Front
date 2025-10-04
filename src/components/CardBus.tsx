import { useNavigate } from "react-router-dom";
import { Bus } from "../models/Bus";

interface CardBusProps {
    bus: Bus;
}

const CardBus: React.FC<CardBusProps> = ({ bus }) => {

    const navigate = useNavigate();

    const handleClick = () => {
        navigate('/bus/' + bus.id); 
    };
    return (
        <div onClick={handleClick} className="flex flex-col justify-between items-center px-6 py-4 bg-[#EBEBEB] rounded-3xl m-4 gap-6
            cursor-pointer hover:shadow-lg hover:scale-[1.02] transition-transform duration-200
            sm:flex-row sm:gap-[0px]"
            >
            <p className="text-2xl font-semibold"
            >Ruta {bus.busNumber}</p>
            <div
                className={`rounded-2xl inline-flex 
                    flex flex-col items-center justify-center
                    outline outline-2 outline-offset-4 
                    px-[5rem] py-2 text-lg font-semibold
                    ${bus.active
                        ? "outline-[#3BA5FF] text-[#3BA5FF] bg-[#BAE0FF]"
                        : "outline-[#FF3636] text-[#FF3636] bg-[#FFB8B8]"
                    }`}
            >
                {bus.active ? "Activo" : "Inactivo"}
            </div>
        </div>
    );
}

export default CardBus;