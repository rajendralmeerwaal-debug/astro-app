import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calendar, Clock, ShieldCheck, Star, Users, PhoneCall, 
  ChevronRight, Sparkles, AlertCircle, Video, Play, ExternalLink
} from 'lucide-react';
import { LanguageType, AppointmentSlot, ActiveBooking } from '../types';

interface AppointmentsProps {
  language: LanguageType;
  activeBookings: ActiveBooking[];
  onBookSlot: (slotData: { serviceTypeEn: string; serviceTypeHi: string; date: string; timeSlot: string; price: number }) => void;
  isDark?: boolean;
}

export default function Appointments({
  language,
  activeBookings,
  onBookSlot,
  isDark
}: AppointmentsProps) {
  
  const [selectedService, setSelectedService] = useState<number>(0);
  const [selectedDateIndex, setSelectedDateIndex] = useState<number>(0);
  const [selectedSlotIndex, setSelectedSlotIndex] = useState<number>(0);

  const services = [
    { id: 1, en: 'Career & Business Growth consultation', hi: 'करियर एवं व्यापार उन्नति परामर्श', fee: 501, duration: '30 Mins' },
    { id: 2, en: 'Marriage & Relationship harmony', hi: 'दाम्पत्य एवं प्रेम सम्बन्ध ज्योतिष विचार', fee: 501, duration: '30 Mins' },
    { id: 3, en: 'Health & Spiritual Healing remedies', hi: 'आरोग्यता एवं आध्यात्मिक चक्र हीलिंग उपाय', fee: 501, duration: '30 Mins' },
    { id: 4, en: 'Kundli Dosha Nivaran (Kaalsarp/Manglik)', hi: 'कुंडली दोष निवारण महायज्ञ परामर्श (कालसर्प/मांगलिक)', fee: 1101, duration: '45 Mins' },
  ];

  // Generate next 7 days dynamically starting from today
  const getNext7Days = () => {
    const days = [];
    const weekdays = language === 'hi' 
      ? ['रविवार', 'सोमवार', 'मंगलवार', 'बुधवार', 'गुरुवार', 'शुक्रवार', 'शनिवार']
      : ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    for (let i = 0; i < 7; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      days.push({
        dayName: weekdays[d.getDay()],
        dateNum: d.getDate(),
        monthName: d.toLocaleString('default', { month: 'short' }),
        fullDateStr: d.toLocaleDateString()
      });
    }
    return days;
  };

  const daysList = getNext7Days();

  // Simulated slot availability
  const timeSlots: AppointmentSlot[] = [
    { id: 's1', time: '10:00 AM', status: 'available' },
    { id: 's2', time: '11:30 AM', status: 'booked' },
    { id: 's3', time: '02:00 PM', status: 'available' },
    { id: 's4', time: '03:30 PM', status: 'available' },
    { id: 's5', time: '05:00 PM', status: 'booked' },
    { id: 's6', time: '06:30 PM', status: 'available' },
  ];

  const handleBookingTrigger = () => {
    const service = services[selectedService];
    const dateObj = daysList[selectedDateIndex];
    const slot = timeSlots[selectedSlotIndex];

    if (slot.status === 'booked') return;

    onBookSlot({
      serviceTypeEn: service.en,
      serviceTypeHi: service.hi,
      date: `${dateObj.dayName}, ${dateObj.dateNum} ${dateObj.monthName}`,
      timeSlot: slot.time,
      price: service.fee
    });
  };

  return (
    <div id="appointments-view-container" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      
      {/* Active Consultations Countdown List (Left/Top) */}
      <div className="lg:col-span-4 space-y-6">
        
        {/* About Acharya Shastri card */}
        <div className="bg-white border border-amber-950/10 rounded-3xl p-6 text-center space-y-4 shadow-sm text-amber-950">
          <div className="relative w-24 h-24 mx-auto rounded-full overflow-hidden border-2 border-amber-600">
            <img
              src="https://picsum.photos/seed/shastri/200/200"
              alt="Acharya Shastri"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h3 className="font-serif font-bold text-amber-950 text-base">Acharya Hari Priya Shastri</h3>
            <p className="text-[10px] text-amber-700 font-mono tracking-widest uppercase mt-0.5">
              {language === 'hi' ? 'प्रधान ज्योतिष विशारद • २५+ वर्ष अनुभव' : 'Supreme Astrological Scholar • 25+ Yrs'}
            </p>
          </div>
          <p className="text-xxs text-amber-950/60 leading-relaxed font-light">
            {language === 'hi'
              ? 'आचार्य जी को वैदिक कुंडली, लाल किताब, प्रश्न कुंडली और रत्न शास्त्र का अचूक ज्ञान है। उनकी दिव्य सलाह ने हजारों जीवन बदले हैं।'
              : 'Acclaimed authority in Vedic horoscope calculations, Vastu Shastra, and celestial gemstone recommendations.'}
          </p>

          <div className="grid grid-cols-2 gap-2 border-t border-amber-950/10 pt-4 text-xxs font-mono">
            <div className="flex flex-col items-center">
              <span className="text-amber-950/40">Reviews</span>
              <span className="text-amber-950 font-bold flex items-center gap-1">
                <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                4.9/5.0
              </span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-amber-950/40">Consulted</span>
              <span className="text-amber-950 font-bold flex items-center gap-1">
                <Users className="w-3.5 h-3.5 text-amber-600" />
                12k+ Souls
              </span>
            </div>
          </div>
        </div>

        {/* List of active bookings */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold text-amber-950/50 uppercase tracking-widest font-mono">
            {language === 'hi' ? 'सक्रिय परामर्श स्लॉट' : 'Your Scheduled Sessions'}
          </h4>

          {activeBookings.length === 0 ? (
            <div className="bg-white border border-amber-950/10 p-5 rounded-2xl text-center text-amber-950/40 text-xxs leading-relaxed font-light shadow-2xs">
              {language === 'hi'
                ? 'वर्तमान में कोई सक्रिय बुकिंग नहीं है। स्लॉट बुक करने के लिए दाईं ओर दी गई तालिका का प्रयोग करें।'
                : 'No active booked slots. Fill out the calendar form to book your direct consultation.'}
            </div>
          ) : (
            activeBookings.map((b) => (
              <motion.div
                key={b.id}
                id={`active-booking-${b.id}`}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white border border-amber-600/30 p-4 rounded-2xl space-y-3 shadow-sm text-amber-950"
              >
                <div className="flex items-start justify-between">
                  <span className="px-2.5 py-0.5 bg-amber-600/10 border border-amber-600/20 text-amber-850 rounded-md text-[9px] font-bold font-mono uppercase tracking-widest">
                    Live Session
                  </span>
                  <span className="text-xxxxs text-amber-950/30 font-mono uppercase">ID: {b.id}</span>
                </div>

                <div className="space-y-1">
                  <h5 className="font-serif font-bold text-xs text-amber-950 line-clamp-1">
                    {language === 'hi' ? b.serviceTypeHi : b.serviceTypeEn}
                  </h5>
                  <p className="text-[10px] text-amber-700 font-mono">
                    {b.date} @ {b.timeSlot}
                  </p>
                </div>

                <div className="flex items-center gap-2 border-t border-amber-950/10 pt-3 justify-between">
                  <span className="text-[10px] text-amber-950/50 font-mono flex items-center gap-1">
                    <Video className="w-3.5 h-3.5 text-amber-600 animate-pulse" />
                    Google Meet Video
                  </span>
                  <a
                    id={`meet-btn-${b.id}`}
                    href={`https://${b.meetLink}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 bg-amber-600 hover:bg-amber-700 text-white rounded-lg text-xxs font-bold uppercase tracking-wider flex items-center gap-1 transition-all shadow-xs"
                  >
                    <span>{language === 'hi' ? 'क्लिक करें' : 'Join Link'}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

              </motion.div>
            ))
          )}
        </div>

      </div>

      {/* Booking Form Layout (Right) */}
      <div className="lg:col-span-8 bg-white border border-amber-950/10 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm text-amber-950">
        
        {/* Step 1: Select Service Category */}
        <div className="space-y-3" id="service-selection">
          <label className="block text-xs font-bold text-amber-950/40 uppercase tracking-widest font-mono">
            {language === 'hi' ? '१. परामर्श परामर्श का विषय चुनें' : '1. Select Consultation Topic'}
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {services.map((srv, idx) => (
              <button
                key={srv.id}
                id={`srv-btn-${idx}`}
                type="button"
                onClick={() => setSelectedService(idx)}
                className={`p-4 rounded-2xl text-left border transition-all cursor-pointer ${
                  selectedService === idx
                    ? 'bg-amber-600/10 border-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.08)]'
                    : 'bg-[#FAF6F0] border-amber-950/10 hover:bg-[#FAF6F0] text-amber-950/70 hover:text-amber-950'
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <span className="text-[10px] text-amber-700 font-mono font-bold uppercase">{srv.duration}</span>
                  <span className="text-sm font-bold text-amber-950 font-mono">₹{srv.fee}</span>
                </div>
                <p className="font-serif font-bold text-xs text-amber-950 line-clamp-2 leading-snug">
                  {language === 'hi' ? srv.hi : srv.en}
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* Step 2: Select Date (Interactive 7 day carousel) */}
        <div className="space-y-3" id="date-selection">
          <label className="block text-xs font-bold text-amber-950/40 uppercase tracking-widest font-mono">
            {language === 'hi' ? '२. परामर्श की तिथि चुनें' : '2. Choose Date'}
          </label>
          <div className="flex gap-2.5 overflow-x-auto pb-2 scrollbar-none">
            {daysList.map((day, idx) => (
              <button
                key={idx}
                id={`date-btn-${idx}`}
                type="button"
                onClick={() => setSelectedDateIndex(idx)}
                className={`flex flex-col items-center justify-center p-3 rounded-2xl border min-w-[70px] shrink-0 transition-all cursor-pointer ${
                  selectedDateIndex === idx
                    ? 'bg-amber-600/10 border-amber-500 text-amber-800 shadow-[0_0_10px_rgba(245,158,11,0.08)] font-bold'
                    : 'bg-[#FAF6F0] border-amber-950/10 text-amber-950/40 hover:bg-[#FAF6F0] hover:text-amber-950'
                }`}
              >
                <span className="text-[10px] font-bold font-mono tracking-wider uppercase opacity-75">{day.dayName}</span>
                <span className="text-lg font-black my-0.5">{day.dateNum}</span>
                <span className="text-[9px] font-bold font-mono uppercase tracking-widest opacity-60">{day.monthName}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Step 3: Select Available Time Slot */}
        <div className="space-y-3" id="time-slot-selection">
          <label className="block text-xs font-bold text-amber-950/40 uppercase tracking-widest font-mono">
            {language === 'hi' ? '३. उपलब्ध समय चुनें' : '3. Choose Available Time Slot'}
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {timeSlots.map((slot, idx) => {
              const isBooked = slot.status === 'booked';
              return (
                <button
                  key={slot.id}
                  id={`slot-btn-${idx}`}
                  type="button"
                  disabled={isBooked}
                  onClick={() => setSelectedSlotIndex(idx)}
                  className={`p-3 rounded-xl border font-mono text-xs font-bold transition-all text-center flex flex-col items-center justify-center gap-1 cursor-pointer ${
                    isBooked
                      ? 'bg-amber-950/5 border-amber-950/5 text-amber-950/20 cursor-not-allowed opacity-50'
                      : selectedSlotIndex === idx
                        ? 'bg-amber-600/10 border-amber-500 text-amber-800 shadow-[0_0_10px_rgba(245,158,11,0.08)]'
                        : 'bg-[#FAF6F0] border-amber-950/10 text-amber-950/60 hover:bg-[#FAF6F0] hover:text-amber-950'
                  }`}
                >
                  <span className="text-[11px]">{slot.time}</span>
                  <span className={`text-[9px] font-mono tracking-wider uppercase ${isBooked ? 'text-red-500' : 'text-emerald-500'}`}>
                    {isBooked ? (language === 'hi' ? 'बुक है' : 'Booked') : (language === 'hi' ? 'खाली है' : 'Available')}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Confirm Action */}
        <motion.button
          id="btn-confirm-appointment-booking"
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          onClick={handleBookingTrigger}
          className="w-full py-4 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs uppercase tracking-[0.25em] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md rounded-xl"
        >
          <PhoneCall className="w-4 h-4" />
          <span>
            {language === 'hi' 
              ? `परामर्श स्लॉट बुक करें (₹${services[selectedService].fee})` 
              : `Confirm Appointment Slot (₹${services[selectedService].fee})`}
          </span>
          <ChevronRight className="w-4 h-4" />
        </motion.button>

        <div className="bg-amber-600/10 border border-amber-600/20 rounded-2xl p-4 flex items-start gap-3 text-xs text-amber-800">
          <Sparkles className="w-5 h-5 shrink-0 text-amber-700 animate-pulse" />
          <p className="font-light">
            {language === 'hi'
              ? 'स्लॉट बुक होने के तुरंत बाद आपको एक गूगल मीट वीडियो लिंक प्रदान किया जाएगा। कृपया चुने हुए समय पर उपस्थित रहें ताकि आचार्य जी सीधे आपके ग्रहों का फलकथन कर सकें।'
              : 'Secure video link (Google Meet) coordinates are auto-provided upon checkout clearance. Maintain punctuality for divine energy sync.'}
          </p>
        </div>

      </div>

    </div>
  );
}
