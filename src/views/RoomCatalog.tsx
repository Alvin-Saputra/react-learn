import React, { useState, useEffect } from 'react';
import RoomCard from '../components/RoomCard'; // Asumsi: file ini juga akan diubah ke .tsx

import type { Room } from '../types/room';

export default function RoomCatalog() {
  // 2. TYPING PADA STATE (Generics)
  // Kita memberi tahu React: "rooms adalah sebuah array yang berisi objek Room"
  const [rooms, setRooms] = useState<Room[]>([]);
  
  // TypeScript cukup pintar melakukan "Inference" (menebak tipe).
  // Karena nilai awalnya '', TS otomatis tahu ini state string.
  const [searchQuery, setSearchQuery] = useState(''); 
  const [isLoading, setIsLoading] = useState(true); // Otomatis tipe boolean

  useEffect(() => {
    const fetchRooms = async () => {
      setIsLoading(true);
      try {
        // Karena kita sudah mendefinisikan tipe, jika Anda salah mengetik properti 
        // (misal: 'capacity' ditulis 'kapasitas'), TypeScript akan langsung error.
        const mockData: Room[] = [
          { id: 1, room_name: 'Alpha Room', room_code: 'A01', capacity: 10, description: 'Ruang meeting kecil' },
          { id: 2, room_name: 'Beta Room', room_code: 'B01', capacity: 20, description: 'Ruang presentasi' },
          { id: 3, room_name: 'Gamma Room', room_code: 'C01', capacity: 5, description: 'Ruang diskusi privat' },
        ];
        
        setTimeout(() => {
          setRooms(mockData);
          setIsLoading(false);
        }, 800);
      } catch (error) {
        console.error("Gagal mengambil data", error);
      }
    };

    fetchRooms();
  }, []);

  const filteredRooms = rooms.filter((room) => 
    room.room_name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // 3. TYPING PADA EVENT HANDLER
  // Mendefinisikan tipe event perubahan pada input text
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  return (
    <div className="p-6 max-w-7xl mx-auto font-sans">
      <div className="mb-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <h1 className="text-2xl font-semibold text-gray-800 tracking-tight">Katalog Ruangan</h1>
        
        <input 
          type="text" 
          placeholder="Cari nama ruangan..." 
          className="px-4 py-2 border border-gray-200 rounded-md focus:outline-none w-full md:w-72"
          value={searchQuery}
          onChange={handleSearchChange} 
        />
      </div>

      {isLoading ? (
        <div className="flex justify-center py-20 text-gray-400">
           Memuat data ruangan...
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRooms.map((room) => (
            <RoomCard 
              key={room.id} 
              room={room} 
              onShowDetailPanel={() => alert(`Detail: ${room.room_name}`)}
            />
          ))}
        </div>
      )}
    </div>
  );
}