import { apiClient } from '../config/api';
import type { Room } from '../types/room';
import type { ApiResponse } from '../types/apiResponse';
// Mendefinisikan standar respons dari backend Booka Room Anda


export const getRooms = async () => {
  // Kita beri tahu Axios apa bentuk data yang diharapkan
  const response = await apiClient.get<ApiResponse<Room[]>>('/rooms');
  return response.data; // Mengembalikan { status, data }
};

export const createRoom = async (roomName: string, capacity: number) => {
  const response = await apiClient.post<ApiResponse<Room>>('/rooms', { roomName, capacity });
  return response.data;
};

export const deleteRoom = async (roomId: number) => {
  const response = await apiClient.delete<ApiResponse<unknown>>(`/rooms/${roomId}`);
  return response.data;
};

export const editRoom = async (roomName: string, capacity: number, description: string, facilities: string, roomId: number) => {
  const response = await apiClient.put<ApiResponse<Room>>(`/rooms/${roomId}`, {
    roomName,
    capacity,
    description,
    facilities
  });
  return response.data;
};