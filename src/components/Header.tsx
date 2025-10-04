function Header() {
    return ( 
        <div className="p-4 bg-blue-500 text-white flex justify-between items-center px-8">
            <a className="text-xl font-bold" href="/">
                Inicio
            </a>
            <div className="inline-flex px-4 py-1 rounded-xl bg-white text-[#3BA5FF] font-semibold cursor-pointer hover:opacity-80 px-4">
                Acceder
            </div>
        </div>
    );
}

export default Header;