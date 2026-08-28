import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { BEAUTY_SERVICES } from '../data/services';
import { BeautyService } from '../types';
import {
  X,
  Clock,
  User,
  Sparkles,
  CheckCircle,
  Scissors,
} from 'lucide-react';

export const BookingModal: React.FC = () => {
  const { isBookingOpen, setIsBookingOpen, bookAppointment, user } = useShop();

  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedService, setSelectedService] = useState<BeautyService | null>(BEAUTY_SERVICES[0]);
  const [selectedDate, setSelectedDate] = useState<string>(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  });
  const [selectedTime, setSelectedTime] = useState<string>('11:00 AM');
  const [stylist, setStylist] = useState<string>('Any Available Stylist');
  const [clientName, setClientName] = useState(user?.name || '');
  const [clientEmail, setClientEmail] = useState(user?.email || '');
  const [clientPhone, setClientPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState(false);

  if (!isBookingOpen) return null;

  const categories = ['All', 'Hair Install', 'Customization', 'Styling', 'Lashes & Makeup'];
  const timeSlots = [
    '09:00 AM',
    '10:30 AM',
    '12:00 PM',
    '01:30 PM',
    '03:00 PM',
    '04:30 PM',
    '06:00 PM',
  ];

  const filteredServices = selectedCategory === 'All'
    ? BEAUTY_SERVICES
    : BEAUTY_SERVICES.filter((s) => s.category === selectedCategory);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedService || !clientName || !clientEmail || !clientPhone) return;

    bookAppointment({
      serviceId: selectedService.id,
      serviceName: selectedService.title,
      servicePrice: selectedService.price,
      depositPaid: selectedService.deposit,
      clientName,
      clientEmail,
      clientPhone,
      date: selectedDate,
      timeSlot: selectedTime,
      stylist,
      notes,
    });

    setBookingSuccess(true);
  };

  const handleClose = () => {
    setIsBookingOpen(false);
    setBookingSuccess(false);
  };

  return (
    <div
      id="booking-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
    >
      <div className="bg-white text-slate-900 w-full max-w-4xl max-h-[92vh] rounded-3xl shadow-2xl border border-pink-200 flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">
        
        {/* Glam Header */}
        <div className="bg-gradient-to-r from-[#ff1379] via-[#ff4396] to-pink-500 border-b border-pink-300 px-6 py-4.5 text-white flex items-center justify-between shrink-0 shadow-md">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-white/20 backdrop-blur-md rounded-2xl text-white shadow-md">
              <Scissors className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] uppercase font-black tracking-widest text-pink-100">
                  Salon & Spa Concierge
                </span>
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-yellow-300 animate-pulse" />
              </div>
              <h2 className="text-lg sm:text-xl font-black tracking-tight uppercase flex items-center gap-2">
                <span>Book a Salon Appointment</span>
              </h2>
            </div>
          </div>

          <button
            onClick={handleClose}
            className="p-1.5 text-white hover:bg-white/20 rounded-xl transition-colors cursor-pointer"
            aria-label="Close booking modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-6 flex-1 bg-[#fff8fa]">
          {bookingSuccess ? (
            <div className="py-12 text-center max-w-md mx-auto space-y-4">
              <div className="w-16 h-16 bg-pink-100 text-pink-600 rounded-full flex items-center justify-center mx-auto border-2 border-pink-300 shadow-lg shadow-pink-500/20">
                <CheckCircle className="w-8 h-8" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-2xl font-black text-slate-900 uppercase">
                  Appointment Confirmed! ✨
                </h3>
                <p className="text-xs text-slate-600">
                  We've booked your styling session with <strong>{stylist}</strong> on{' '}
                  <strong className="text-pink-600">{selectedDate}</strong> at{' '}
                  <strong className="text-pink-600">{selectedTime}</strong>.
                </p>
                <p className="text-[11px] text-slate-500 pt-2">
                  A confirmation email and SMS reminder have been sent to <strong>{clientEmail}</strong>.
                </p>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-pink-200 text-left space-y-2 text-xs shadow-sm">
                <div className="flex justify-between border-b border-pink-100 pb-1.5 font-bold text-slate-900">
                  <span>{selectedService?.title}</span>
                  <span className="text-pink-600 font-extrabold">${selectedService?.price}</span>
                </div>
                <div className="flex justify-between text-slate-600 text-[11px]">
                  <span>Deposit Due on Arrival</span>
                  <span className="font-mono font-bold text-slate-900">${selectedService?.deposit}</span>
                </div>
                <div className="flex justify-between text-slate-600 text-[11px]">
                  <span>Location</span>
                  <span className="text-slate-900 font-medium">Stylux Arena Salon, Suite 400</span>
                </div>
              </div>

              <button
                onClick={handleClose}
                className="w-full bg-gradient-to-r from-pink-500 to-rose-600 hover:from-pink-600 hover:to-rose-700 text-white font-extrabold py-3.5 rounded-2xl transition-all text-xs uppercase tracking-wider cursor-pointer shadow-md"
              >
                Back to Store
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Left Column: Select Service */}
              <div className="lg:col-span-7 space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-2 uppercase tracking-wide">
                    1. Choose Service
                  </label>
                  
                  {/* Category Pills */}
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setSelectedCategory(cat)}
                        className={`text-xs px-3.5 py-1.5 rounded-full font-bold transition-all cursor-pointer uppercase tracking-wider ${
                          selectedCategory === cat
                            ? 'bg-gradient-to-r from-pink-500 to-rose-600 text-white shadow-md shadow-pink-500/20'
                            : 'bg-white text-slate-700 hover:text-pink-600 border border-pink-200'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>

                  {/* Services List */}
                  <div className="space-y-2.5 max-h-[300px] overflow-y-auto pr-1">
                    {filteredServices.map((service) => {
                      const isSelected = selectedService?.id === service.id;
                      return (
                        <div
                          key={service.id}
                          onClick={() => setSelectedService(service)}
                          className={`p-3 rounded-2xl border transition-all cursor-pointer flex gap-3 items-start ${
                            isSelected
                              ? 'border-pink-500 bg-pink-50/80 shadow-md ring-2 ring-pink-500/20'
                              : 'border-pink-200 bg-white hover:border-pink-300'
                          }`}
                        >
                          <img
                            src={service.image}
                            alt={service.title}
                            className="w-16 h-16 rounded-xl object-cover border border-pink-200 shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-1">
                              <h4 className="font-bold text-xs text-slate-900 truncate">
                                {service.title}
                              </h4>
                              <span className="text-xs font-extrabold text-pink-600 shrink-0">
                                ${service.price}
                              </span>
                            </div>
                            <p className="text-[11px] text-slate-500 line-clamp-2 mt-0.5 font-normal">
                              {service.description}
                            </p>
                            <div className="flex items-center gap-3 mt-1.5 text-[10px] text-slate-600 font-semibold">
                              <span className="flex items-center gap-1">
                                <Clock className="w-3 h-3 text-pink-500" />
                                {service.durationMinutes} mins
                              </span>
                              <span className="text-emerald-700 font-bold">
                                Deposit: ${service.deposit}
                              </span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Stylist & Location Selection */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">
                      Preferred Stylist
                    </label>
                    <select
                      value={stylist}
                      onChange={(e) => setStylist(e.target.value)}
                      className="w-full bg-white border border-pink-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-pink-500 font-bold cursor-pointer"
                    >
                      <option value="Any Available Stylist">Any Available Stylist (First Open)</option>
                      <option value="Aria (Lace & Wig Specialist)">Aria (Lace & Wig Specialist)</option>
                      <option value="Chloe (Braids & Twists Artist)">Chloe (Braids & Twists Artist)</option>
                      <option value="Maya (Lash & Makeup Master)">Maya (Lash & Makeup Master)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">
                      Appointment Date
                    </label>
                    <div className="relative">
                      <input
                        type="date"
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        min={new Date().toISOString().split('T')[0]}
                        className="w-full bg-white border border-pink-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-pink-500 font-mono font-bold cursor-pointer"
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Time Slots */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1.5">
                    Select Time Slot
                  </label>
                  <div className="grid grid-cols-4 sm:grid-cols-7 gap-1.5">
                    {timeSlots.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedTime(slot)}
                        className={`text-[11px] py-1.5 rounded-xl font-mono font-bold transition-all cursor-pointer ${
                          selectedTime === slot
                            ? 'bg-gradient-to-r from-pink-500 to-rose-600 text-white shadow-sm'
                            : 'bg-white border border-pink-200 text-slate-700 hover:border-pink-400'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Client Info & Summary */}
              <div className="lg:col-span-5 bg-white p-4.5 rounded-2xl border border-pink-200 shadow-sm flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 border-b border-pink-100 pb-2">
                    <User className="w-4 h-4 text-pink-600" />
                    <h3 className="text-xs font-bold text-slate-900 uppercase">
                      2. Your Contact Details
                    </h3>
                  </div>

                  <div className="space-y-2.5">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        placeholder="e.g. Jessica Smith"
                        className="w-full bg-pink-50/50 border border-pink-200 rounded-xl px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-pink-500"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-700 mb-1">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          value={clientEmail}
                          onChange={(e) => setClientEmail(e.target.value)}
                          placeholder="jessica@example.com"
                          className="w-full bg-pink-50/50 border border-pink-200 rounded-xl px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-pink-500"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-slate-700 mb-1">
                          Mobile Phone *
                        </label>
                        <input
                          type="tel"
                          value={clientPhone}
                          onChange={(e) => setClientPhone(e.target.value)}
                          placeholder="+1 (555) 019-2834"
                          className="w-full bg-pink-50/50 border border-pink-200 rounded-xl px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-pink-500 font-mono"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 mb-1">
                        Hair Notes / Special Requests
                      </label>
                      <textarea
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Mention your wig length, lace preference, or custom style requests..."
                        rows={2}
                        className="w-full bg-pink-50/50 border border-pink-200 rounded-xl px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-pink-500 resize-none"
                      />
                    </div>
                  </div>

                  {/* Summary Box */}
                  {selectedService && (
                    <div className="bg-pink-50/70 p-3 rounded-xl border border-pink-200 space-y-1.5 text-xs">
                      <div className="flex justify-between text-slate-700">
                        <span>Selected Service:</span>
                        <span className="font-bold text-slate-900">{selectedService.title}</span>
                      </div>
                      <div className="flex justify-between text-slate-600">
                        <span>Stylist:</span>
                        <span className="font-bold text-pink-600">{stylist}</span>
                      </div>
                      <div className="flex justify-between text-slate-600 font-mono">
                        <span>Time:</span>
                        <span className="font-semibold">{selectedDate} at {selectedTime}</span>
                      </div>
                      <div className="border-t border-pink-200 pt-1.5 flex justify-between font-bold text-slate-900">
                        <span>Total Service Fee:</span>
                        <span className="text-pink-600 text-sm font-mono font-black">${selectedService.price}</span>
                      </div>
                      <div className="text-[10px] text-slate-500 font-medium">
                        ✨ Deposit of ${selectedService.deposit} is payable upon arrival at the salon.
                      </div>
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 hover:from-pink-600 hover:to-rose-700 text-white font-extrabold py-3.5 rounded-2xl shadow-lg shadow-pink-500/25 transition-all text-xs tracking-wider uppercase flex items-center justify-center gap-2 cursor-pointer mt-3 active:scale-98"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Confirm Appointment Booking</span>
                </button>
              </div>

            </form>
          )}
        </div>

      </div>
    </div>
  );
};
