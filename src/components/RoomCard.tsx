import React from 'react';
// Asumsi: Interface Room ini di-export dari RoomCatalog.tsx atau file terpisah
import type { Room } from '../types/room'; 

// 1. DEFINISI TYPE PROPS
type RoomCardProps = {
  room: Room;                       // Menggunakan interface Room yang sudah dibuat
  onShowDetailPanel: () => void;    // Fungsi yang tidak menerima argumen dan tidak me-return apapun
  actionsSlot?: React.ReactNode;    // Tanda "?" berarti opsional. ReactNode adalah tipe untuk elemen JSX apa pun.
};

// 2. PENERAPAN PADA KOMPONEN
// Kita menyematkan : RoomCardProps langsung setelah destrukturisasi objek props
export default function RoomCard({ room, onShowDetailPanel, actionsSlot }: RoomCardProps) {
  return (
    <div className="px-2 py-2 rounded-lg shadow-[0_15px_40px_rgba(0,0,0,0.15)] border hover:border-gray-400 transition-all">
      <div 
        className="flex flex-row flex-no-wrap justify-start items-center max-w-xl gap-6 cursor-pointer"
        onClick={onShowDetailPanel}
      >
        <div className="flex-shrink-0 w-full md:w-[250px]">
          <img 
            className="h-[200px] w-full object-cover rounded-lg"
            src= "https://images.unsplash.com/photo-1616047006789-b7af5afb8c20?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt={room.room_name} 
          />
        </div>

        <div className="flex flex-col">
          <h2 className="font-semibold text-lg m-0">{room.room_name}</h2>
          <p className="text-sm text-gray-500 m-0">{room.room_code}</p>
          <p className="text-sm text-gray-600 mt-2">{room.description}</p>

          <div className="flex gap-4 mt-3">
            <div className="flex items-center text-sm text-gray-500">
              <span className="mr-2">👥</span> Kapasitas: {room.capacity}
            </div>
          </div>

          <div className="mt-4">
            {/* TypeScript tahu actionsSlot mungkin undefined, tapi React aman me-render undefined */}
            {actionsSlot} 
          </div>
        </div>
      </div>
    </div>
  );
}