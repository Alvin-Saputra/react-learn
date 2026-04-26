

export interface Room {
  id: number;
  room_name: string;
  room_code: string;
  capacity: number;
  description: string;
}

export type RoomStatus = 'available' | 'booked' | 'maintenance';

export interface RoomPayload {
  room_name: string;
  room_code: string;
  capacity: number;

}