import {Headset, Info, Accessibility, Search} from 'lucide-react';
import './App.css'

/* =========================
   BARRA TOPO
========================= */

export default function BarraTopo() {
  return (
    <div className="bg-gray-100 top-5 right-5 z-50 flex items-center justify-between backdrop-blur-sm px-4 py-2 shadow-lg">
      <a href='' className='text-blue-600 font-semibold p-3 pl-10'>Prefeitura Municipal de Bom Jardim</a>
      <div className='flex flex-row gap-6 p-3 pr-10'>
        <a href='' className='text-black font-semibold flex items-center gap-1'><Headset size={16}></Headset>Ouvidoria</a>
        <a href='' className='text-black font-semibold flex items-center gap-1'><Info size={16}></Info>Transparencia</a>
        <a href='' className='text-black font-semibold flex items-center gap-1'><Accessibility size={16}></Accessibility>Acessiblidade</a>
        <a href='' className='text-black font-semibold flex items-center gap-1'><Search size={16}></Search>Pesquisar</a>
      </div>
    </div>
  );
}