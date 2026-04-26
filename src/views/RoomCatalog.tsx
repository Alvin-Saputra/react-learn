import React, { useState, useEffect } from "react";
import RoomCard from "../components/RoomCard";
import AddRoomDialog from "../components/RoomBookingDialog";
import { useRoomStore } from "../store/roomStore"; // Sesuaikan path impor

export default function RoomCatalog() {
  // 1. MEMANGGIL GLOBAL STATE (Zustand)
  // Kita mengambil state dan action yang kita butuhkan dari store
  const { roomData, isLoading, error, fetchRooms, addRoom } = useRoomStore();

  // 2. MEMANGGIL LOCAL STATE (React useState)
  // Search query tetap di sini karena ini urusan UI lokal, bukan data global
  const [searchQuery, setSearchQuery] = useState("");
  const [isAddRoomDialogOpen, setIsAddRoomDialogOpen] = useState(false);

  // 3. SIKLUS HIDUP (Pengganti onMounted)
  useEffect(() => {
    // Memanggil action dari store saat komponen pertama kali dimuat
    fetchRooms();
  }, [fetchRooms]); // Memasukkan fetchRooms ke dependency array adalah best practice React

  // 4. COMPUTED DATA
  // Menggunakan roomData dari store, bukan dari useState lokal lagi
  const filteredRooms = roomData.filter((room) =>
    room.room_name.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const handleAddRoom = async (roomName: string, capacity: number) => {
    return await addRoom(roomName, capacity);
  };

  return (
    <div className="p-6 max-w-7xl mx-auto font-sans">
      <div className="mb-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <h1 className="text-2xl font-semibold text-gray-800 tracking-tight">
          Katalog Ruangan
        </h1>

        <input
          type="text"
          placeholder="Cari nama ruangan..."
          className="px-4 py-2 border border-gray-200 rounded-md focus:outline-none w-full md:w-72"
          value={searchQuery}
          onChange={handleSearchChange}
        />
        <button
          onClick={() => setIsAddRoomDialogOpen(true)}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 whitespace-nowrap"
        >
          + Tambah Ruangan
        </button>
      </div>

      {/* Menampilkan pesan error jika API gagal */}
      {error && (
        <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-md border border-red-200">
          <p className="font-medium">Gagal memuat data:</p>
          <p className="text-sm">{error}</p>
        </div>
      )}

      {/* Menampilkan status loading dari store */}
      {isLoading ? (
        <div className="flex justify-center py-20 text-gray-400">
          Memuat data ruangan dari server...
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

      {!isLoading && !error && filteredRooms.length === 0 && (
        <div className="text-center py-20 text-gray-400 border border-dashed rounded-lg mt-6">
          <p>Ruangan tidak ditemukan.</p>
        </div>
      )}

      <AddRoomDialog
        isOpen={isAddRoomDialogOpen}
        onClose={() => setIsAddRoomDialogOpen(false)}
        onSave={handleAddRoom}
      />
    </div>
  );
}
