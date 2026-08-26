import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { BEAUTY_SERVICES } from '../data/services';
import { BeautyService } from '../types';
import {
  X,
  Calendar,
  Clock,
  User,
  Sparkles,
  CheckCircle,
  Phone,
  Mail,
  Scissors,
  DollarSign,
  Heart,
} from 'lucide-react';

export const BookingModal: React.FC = () => {
  const { isBookingOpen, setIsBookingOpen, bookAppointment, formatPrice, user } = useShop();

  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedService, setSelectedService] = useState<BeautyService | null>(BEAUTY_SERVICES[0]);
  const [selectedDate, setSelectedDate] = useState<string>(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  });
  const [selectedTime, setSelectedTime] = useState<string>('11:00 AM');
  const [stylist, setStylist] = useState<string>('June (Master Stylist)');
  const [clientName, setClientName] = useState(user?.name || '');
  const [clientEmail, setClientEmail] = useState(user?.email || '');
  const [clientPhone, setClientPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState(false);

  if (!isBookingOpen) return null;

  const categories = ['All', 'Hair Install', 'Customization', 'Styling', 'Lashes & Makeup'];
  const timeSlots = [
    '09:30 AM',
    '11:00 AM',
    '01:00 PM',
    '02:30 PM',
    '04:00 PM',
    '05:30 PM',
    '07:00 PM',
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
      <div className="bg-white text-slate-900 w-full max-w-4xl max-h-[92vh] rounded-2xl shadow-2xl border border-pink-200 flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">
        
        {/* Glam Header */}
        <div className="bg-gradient-to-r from-pink-500 via-rose-400 to-pink-600 px-6 py-4 text-white flex items-center justify-between shrink-0 shadow-md">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-white/20 backdrop-blur-md rounded-lg text-white">
              <Scissors className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xs uppercase font-bold tracking-widest bg-white/20 px-2 py-0.5 rounded-full">
                  Enhanced Beauty by June Studio
                </span>
              </div>
              <h2 className="text-lg sm:text-xl font-black tracking-tight flex items-center gap-1.5">
                <span>VIP Beauty & Wig Appointment Booking</span>
                <Sparkles className="w-4 h-4 text-amber-200 animate-pulse" />
              </h2>
            </div>
          </div>

          <button
            onClick={handleClose}
            className="p-1.5 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition-colors cursor-pointer"
            aria-label="Close booking modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-6 flex-1 bg-pink-50/20">
          {bookingSuccess ? (
            <div className="py-12 text-center max-w-md mx-auto space-y-4">
              <div className="w-16 h-16 bg-pink-100 text-pink-600 rounded-full flex items-center justify-center mx-auto border-2 border-pink-300 shadow-inner animate-bounce">
                <CheckCircle className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <h3 className="text-2xl font-black text-slate-900 font-serif-lux">
                  Appointment Confirmed! 💖
                </h3>
                <p className="text-xs text-slate-600">
                  We have reserved your beauty session with <strong>{stylist}</strong> on{' '}
                  <strong className="text-pink-600">{selectedDate}</strong> at{' '}
                  <strong className="text-pink-600">{selectedTime}</strong>.
                </p>
                <p className="text-[11px] text-slate-500 pt-2">
                  A confirmation SMS & calendar invite have been dispatched to <strong>{clientEmail}</strong>.
                </p>
              </div>

              <div className="bg-white p-4 rounded-xl border border-pink-200 text-left space-y-2 text-xs shadow-sm">
                <div className="flex justify-between border-b border-pink-100 pb-1.5 font-bold">
                  <span>{selectedService?.title}</span>
                  <span className="text-pink-600">${selectedService?.price}</span>
                </div>
                <div className="flex justify-between text-slate-600 text-[11px]">
                  <span>Deposit Payable at Studio</span>
                  <span>${selectedService?.deposit}</span>
                </div>
                <div className="flex justify-between text-slate-600 text-[11px]">
                  <span>Studio Location</span>
                  <span>Buckhead Beauty Suite / Lagos VIP Studio</span>
                </div>
              </div>

              <button
                onClick={handleClose}
                className="w-full bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white font-bold py-3 rounded-xl shadow-lg shadow-pink-500/25 transition-all text-xs tracking-wider uppercase cursor-pointer"
              >
                Done & Return to Shopping
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Left Column: Select Service */}
              <div className="lg:col-span-7 space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-pink-900 mb-2">
                    1. Choose Beauty or Hair Service
                  </label>
                  
                  {/* Category Pills */}
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setSelectedCategory(cat)}
                        className={`text-xs px-3 py-1 rounded-full font-semibold transition-colors cursor-pointer ${
                          selectedCategory === cat
                            ? 'bg-pink-600 text-white shadow-sm'
                            : 'bg-white text-slate-600 hover:bg-pink-50 border border-pink-200'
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
                          className={`p-3 rounded-xl border transition-all cursor-pointer flex gap-3 items-start ${
                            isSelected
                              ? 'border-pink-500 bg-pink-50/70 shadow-sm ring-1 ring-pink-400'
                              : 'border-pink-100 bg-white hover:border-pink-300'
                          }`}
                        >
                          <img
                            src={service.image}
                            alt={service.title}
                            className="w-16 h-16 rounded-lg object-cover border border-pink-200 shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-1">
                              <h4 className="font-bold text-xs text-slate-900 truncate">
                                {service.title}
                              </h4>
                              <span className="text-xs font-black text-pink-600 shrink-0">
                                ${service.price}
                              </span>
                            </div>
                            <p className="text-[11px] text-slate-500 line-clamp-2 mt-0.5">
                              {service.description}
                            </p>
                            <div className="flex items-center gap-3 mt-1.5 text-[10px] text-slate-500">
                              <span className="flex items-center gap-1">
                                <Clock className="w-3 h-3 text-pink-500" />
                                {service.durationMinutes} mins
                              </span>
                              <span className="text-pink-600 font-semibold">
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
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
                      Preferred Stylist
                    </label>
                    <select
                      value={stylist}
                      onChange={(e) => setStylist(e.target.value)}
                      className="w-full bg-white border border-pink-200 rounded-lg px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-pink-500 font-medium"
                    >
                      <option value="June (Master Stylist)">June (Master Stylist & Founder)</option>
                      <option value="Aria (Lace & Wig Specialist)">Aria (Lace & Wig Specialist)</option>
                      <option value="Chloe (Goddess Braids Artist)">Chloe (Goddess Braids Artist)</option>
                      <option value="Maya (Lashes & Glam Artist)">Maya (Lashes & Glam Artist)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
                      Appointment Date
                    </label>
                    <div className="relative">
                      <input
                        type="date"
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        min={new Date().toISOString().split('T')[0]}
                        className="w-full bg-white border border-pink-200 rounded-lg px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-pink-500 font-medium"
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Time Slots */}
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Available Time Slot
                  </label>
                  <div className="grid grid-cols-4 sm:grid-cols-7 gap-1.5">
                    {timeSlots.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedTime(slot)}
                        className={`text-[11px] py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                          selectedTime === slot
                            ? 'bg-pink-600 text-white shadow-sm'
                            : 'bg-white border border-pink-200 text-slate-700 hover:bg-pink-50'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Client Info & Summary */}
              <div className="lg:col-span-5 bg-white p-4 rounded-xl border border-pink-200 shadow-sm flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-1.5 border-b border-pink-100 pb-2">
                    <Heart className="w-4 h-4 text-pink-500 fill-pink-500" />
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                      2. Guest Information
                    </h3>
                  </div>

                  <div className="space-y-2.5">
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        Full Name *
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          value={clientName}
                          onChange={(e) => setClientName(e.target.value)}
                          placeholder="e.g. Jessica Williams"
                          className="w-full bg-pink-50/30 border border-pink-200 rounded-lg px-3 py-1.5 text-xs text-slate-800 focus:outline-none focus:border-pink-500"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          value={clientEmail}
                          onChange={(e) => setClientEmail(e.target.value)}
                          placeholder="you@domain.com"
                          className="w-full bg-pink-50/30 border border-pink-200 rounded-lg px-3 py-1.5 text-xs text-slate-800 focus:outline-none focus:border-pink-500"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                          Mobile Phone *
                        </label>
                        <input
                          type="tel"
                          value={clientPhone}
                          onChange={(e) => setClientPhone(e.target.value)}
                          placeholder="+1 (404) 555-0199"
                          className="w-full bg-pink-50/30 border border-pink-200 rounded-lg px-3 py-1.5 text-xs text-slate-800 focus:outline-none focus:border-pink-500"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        Notes / Wig Length / Desired Style (Optional)
                      </label>
                      <textarea
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Let June know if you are bringing your own wig or purchasing in-store today..."
                        rows={2}
                        className="w-full bg-pink-50/30 border border-pink-200 rounded-lg px-3 py-1.5 text-xs text-slate-800 focus:outline-none focus:border-pink-500 resize-none"
                      />
                    </div>
                  </div>

                  {/* Summary Box */}
                  {selectedService && (
                    <div className="bg-pink-50/60 p-3 rounded-lg border border-pink-200 space-y-1.5 text-xs">
                      <div className="flex justify-between text-slate-700">
                        <span>Selected Service:</span>
                        <span className="font-bold text-slate-900">{selectedService.title}</span>
                      </div>
                      <div className="flex justify-between text-slate-700">
                        <span>Stylist:</span>
                        <span className="font-semibold text-pink-700">{stylist}</span>
                      </div>
                      <div className="flex justify-between text-slate-700">
                        <span>Time:</span>
                        <span>{selectedDate} at {selectedTime}</span>
                      </div>
                      <div className="border-t border-pink-200 pt-1.5 flex justify-between font-bold text-slate-900">
                        <span>Total Service Fee:</span>
                        <span className="text-pink-600 text-sm">${selectedService.price}</span>
                      </div>
                      <div className="text-[10px] text-slate-500">
                        ✨ Deposit of ${selectedService.deposit} holds your slot (no charge today for booking).
                      </div>
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 hover:from-pink-600 hover:to-rose-600 text-white font-bold py-3 rounded-xl shadow-lg shadow-pink-500/25 transition-all text-xs tracking-wider uppercase flex items-center justify-center gap-1.5 cursor-pointer mt-3"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Confirm Appointment Now</span>
                </button>
              </div>

            </form>
          )}
        </div>

      </div>
    </div>
  );
};
