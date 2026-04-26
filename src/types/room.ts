// src/types/room.ts

export interface Room {
  id: number;
  room_name: string;
  room_code: string;
  capacity: number;
  description: string;
}

// Praktik Baik: Anda juga bisa menambahkan tipe pendukung di file yang sama
export type RoomStatus = 'available' | 'booked' | 'maintenance';

export interface RoomPayload {
  room_name: string;
  room_code: string;
  capacity: number;
  // id tidak ada karena ini untuk payload tambah ruangan baru
}