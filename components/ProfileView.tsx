import React, { useState } from 'react';
import { useOrder } from '../context/OrderContext';
import { User, Camera, Upload, Save, ArrowLeft, ShieldCheck } from 'lucide-react';
import { Department } from '../types';

export const ProfileView: React.FC = () => {
  const { user, updateUserProfile, setActiveView } = useOrder();
  
  // Local state for form
  const [formData, setFormData] = useState({
    name: user.name,
    rollNumber: user.rollNumber,
    department: user.department,
    phone: user.phone,
  });
  
  const [photoPreview, setPhotoPreview] = useState(user.profilePhoto);
  const [idCardPreview, setIdCardPreview] = useState(user.idCardImage);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: 'PHOTO' | 'ID') => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        if (type === 'PHOTO') setPhotoPreview(result);
        else setIdCardPreview(result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile({
      ...formData,
      profilePhoto: photoPreview,
      idCardImage: idCardPreview
    });
  };

  return (
    <div className="max-w-2xl mx-auto animate-fade-in pb-24">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <button 
          onClick={() => setActiveView('CUSTOMER')}
          className="p-2 rounded-full bg-white border border-gray-200 hover:bg-gray-50 transition-colors"
        >
          <ArrowLeft size={20} className="text-gray-600" />
        </button>
        <h2 className="text-3xl font-display font-bold text-gray-900">My Profile</h2>
      </div>

      <form onSubmit={handleSave} className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        {/* Profile Photo Section */}
        <div className="relative h-40 bg-gradient-to-r from-red-600 to-orange-600">
           <div className="absolute -bottom-12 left-1/2 -translate-x-1/2">
              <div className="relative group">
                <div className="w-32 h-32 rounded-full border-4 border-white shadow-lg overflow-hidden bg-gray-100">
                  {photoPreview ? (
                    <img src={photoPreview} alt="Profile" className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400">
                      <User size={48} />
                    </div>
                  )}
                </div>
                <label className="absolute bottom-1 right-1 p-2 bg-gray-900 text-white rounded-full cursor-pointer hover:bg-gray-700 transition-colors shadow-md">
                   <Camera size={16} />
                   <input type="file" accept="image/*" className="hidden" onChange={(e) => handleFileChange(e, 'PHOTO')} />
                </label>
              </div>
           </div>
        </div>

        <div className="pt-16 p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700">Full Name</label>
              <input 
                type="text" 
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 outline-none transition-all"
                placeholder="John Doe"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700">Phone Number</label>
              <input 
                type="text" 
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 outline-none transition-all"
                placeholder="+91 9876543210"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700">Roll Number</label>
              <input 
                type="text" 
                value={formData.rollNumber}
                onChange={(e) => setFormData({...formData, rollNumber: e.target.value})}
                className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 outline-none transition-all"
                placeholder="PG/24/XXX"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700">Department</label>
              <div className="relative">
                <select 
                  value={formData.department}
                  onChange={(e) => setFormData({...formData, department: e.target.value as Department})}
                  className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 outline-none transition-all appearance-none cursor-pointer"
                >
                  <option value="">Select Department</option>
                  <option value="PGDM">PGDM</option>
                  <option value="PGDM-IB">PGDM-IB</option>
                  <option value="PGDM-RM">PGDM-RM</option>
                  <option value="PGDM-IBM">PGDM-IBM</option>
                </select>
                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-gray-100">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
               <ShieldCheck className="text-green-600" /> Student Verification
            </h3>
            
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 flex flex-col items-center justify-center bg-gray-50 hover:bg-gray-100 transition-colors text-center relative overflow-hidden group">
               {idCardPreview ? (
                 <>
                   <img src={idCardPreview} alt="ID Card" className="max-h-48 object-contain mb-4 rounded shadow-sm" />
                   <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <p className="text-white font-bold">Change Image</p>
                   </div>
                 </>
               ) : (
                 <>
                   <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center mb-3">
                     <Upload className="text-gray-500" />
                   </div>
                   <p className="text-sm font-medium text-gray-900">Upload Student ID Card</p>
                   <p className="text-xs text-gray-500 mt-1">PNG, JPG up to 5MB</p>
                 </>
               )}
               <input 
                 type="file" 
                 accept="image/*" 
                 className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" 
                 onChange={(e) => handleFileChange(e, 'ID')}
               />
            </div>
          </div>

          <div className="pt-4 flex justify-end">
            <button 
              type="submit"
              className="px-8 py-3 bg-gray-900 text-white font-bold rounded-xl hover:bg-red-600 transition-colors flex items-center gap-2 shadow-lg"
            >
              <Save size={18} /> Save Changes
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};
