import React, { useState } from 'react';

interface AddRoomDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (roomName: string, capacity: number) => Promise<boolean>;
}

export default function AddRoomDialog({ isOpen, onClose, onSave }: AddRoomDialogProps) {
  // State lokal: Gunakan string ('') untuk capacity agar input tidak error saat dihapus
  const [formData, setFormData] = useState({
    roomName: '',
    capacity: '' 
  });

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // 1. Ubah capacity kembali menjadi Number sebelum dikirim
    const isSuccess = await onSave(formData.roomName, Number(formData.capacity));
    
    // 2. Hanya tutup dialog dan reset form JIKA penyimpanan berhasil
    if (isSuccess) {
      setFormData({ roomName: '', capacity: '' }); // Reset isian form
      onClose(); 
    }
  };
  

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-2xl overflow-hidden border border-gray-100">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
          <h2 className="text-xl font-semibold text-gray-800">Tambah Ruangan Baru</h2>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nama Ruangan
            </label>
            <input
              type="text"
              name="roomName"
              required
              value={formData.roomName}
              onChange={handleChange}
              placeholder="Contoh: Ruang Meeting Alpha"
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Kapasitas (Orang)
            </label>
            <input
              type="number"
              name="capacity"
              required
              value={formData.capacity}
              onChange={handleChange}
              placeholder="0"
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4 justify-end">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 rounded-lg transition-colors"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-md transition-all active:scale-95"
            >
              Simpan Ruangan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}