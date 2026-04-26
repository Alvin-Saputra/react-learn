import { create } from 'zustand';
import axios from 'axios'; // Wajib diimpor untuk axios.isAxiosError
import { getRooms, createRoom, deleteRoom, editRoom } from '../services/roomService';
import type { Room } from '../types/room';

// --- HELPER FUNCTION UNTUK ERROR ---
// Fungsi ini menerima error berbentuk apa saja (unknown) dan pasti mengembalikan string
const getErrorMessage = (err: unknown): string => {
  if (axios.isAxiosError(err)) {
    // Menangkap pesan spesifik dari backend Express.js jika ada
    return err.response?.data?.message || err.message;
  }
  if (err instanceof Error) {
    // Menangkap error bawaan JavaScript (misal: TypeError)
    return err.message;
  }
  if (typeof err === "string") {
    // Menangkap error yang dilempar paksa (throw "Error Text")
    return err;
  }
  return "Terjadi kesalahan sistem yang tidak diketahui.";
};


// --- KONTRAK STORE ---
interface RoomState {
  roomData: Room[];
  isLoading: boolean;
  error: string | null; // Sekarang dikunci sebagai string
  message: string | null;
  
  fetchRooms: () => Promise<boolean>;
  addRoom: (roomName: string, capacity: number) => Promise<boolean>;
  removeRoom: (roomId: number) => Promise<boolean>;
  updateRoom: (roomName: string, capacity: number, description: string, facilities: string, id: number) => Promise<boolean>;
}


// --- IMPLEMENTASI STORE ---
export const useRoomStore = create<RoomState>((set, get) => ({
  roomData: [],
  isLoading: false,
  error: null,
  message: null,

  fetchRooms: async () => {
    set({ isLoading: true, error: null }); 
    try {
      const response = await getRooms();
      
      if (response.status === 'success') {
        set({ roomData: response.data, message: "Data ruangan berhasil diambil.", isLoading: false });
        return true;
      } else {
        set({ message: "Gagal mengambil data ruangan.", isLoading: false });
        return false;
      }
    } catch (err) {
      // Menggunakan helper function agar bersih
      const errMsg = getErrorMessage(err);
      set({ error: errMsg, message: errMsg, isLoading: false });
      return false;
    }
  },

  addRoom: async (roomName, capacity) => {
    set({ isLoading: true, error: null });
    try {
      const response = await createRoom(roomName, capacity);
      if (response.status === 'success') {
        get().fetchRooms(); // Refresh data
        set({ message: 'Ruangan berhasil ditambahkan.', isLoading: false });
        return true;
      } else {
        set({ message: 'Gagal menambahkan ruangan.', isLoading: false });
        return false;
      }
    } catch (err) {
      const errMsg = getErrorMessage(err);
      set({ error: errMsg, message: errMsg, isLoading: false });
      return false;
    }
  },

  removeRoom: async (roomId) => {
    set({ isLoading: true, error: null });
    try {
      const response = await deleteRoom(roomId);
      if (response.status === 'success') {
        const currentRooms = get().roomData;
        set({ 
          roomData: currentRooms.filter(room => room.id !== roomId),
          message: "Ruangan berhasil dihapus.",
          isLoading: false
        });
        return true;
      }
      set({ message: "Gagal menghapus ruangan.", isLoading: false });
      return false;
    } catch (err) {
      const errMsg = getErrorMessage(err);
      set({ error: errMsg, message: errMsg, isLoading: false });
      return false;
    }
  },

  updateRoom: async (roomName, capacity, description, facilities, id) => {
    set({ isLoading: true, error: null });
    try {
      const response = await editRoom(roomName, capacity, description, facilities, id);
      if (response.status === 'success') {
        get().fetchRooms();
        set({ message: "Data ruangan berhasil diperbarui.", isLoading: false });
        return true;
      }
      set({ message: "Gagal memperbarui data ruangan.", isLoading: false });
      return false;
    } catch (err) {
      const errMsg = getErrorMessage(err);
      set({ error: errMsg, message: errMsg, isLoading: false });
      return false;
    }
  }
}));