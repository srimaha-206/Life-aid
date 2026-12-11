import React, { useState, useEffect } from 'react';
import { Hospital, MapPin, Phone, Clock, Search, ShieldCheck, Navigation, AlertCircle } from 'lucide-react';
import { fetchHospitals } from '../../services/api.js';
import { useEmergency } from '../../context/EmergencyContext.jsx';

export function HospitalFinder() {
  const [hospitals, setHospitals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [emergencyOnly, setEmergencyOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { openEmergencyCallModal } = useEmergency();

  useEffect(() => {
    loadHospitalData();
  }, [emergencyOnly, searchQuery]);

  const loadHospitalData = async () => {
    try {
      setLoading(true);
      const data = await fetchHospitals({
        emergencyOnly,
        search: searchQuery
      });
      setHospitals(data || []);
    } catch (err) {
      console.error('Failed to load hospitals:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenMaps = (address, name) => {
    const query = encodeURIComponent(`${name}, ${address}`);
    window.open(`https://www.google.com/maps/search/?api=1&query=${query}`, '_blank');
  };

  return (
    <div className="max-w-6xl mx-auto py-6 sm:py-10 px-4 space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <div className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-brand-600 bg-brand-50 dark:bg-brand-950/60 px-3 py-1 rounded-full">
          <Hospital className="w-4 h-4" />
          <span>Nearby Emergency Care Directory</span>
        </div>
        <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
          Find Nearest Healthcare Facilities
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Locate 24/7 Trauma Centers, Emergency Departments, and Outpatient Urgent Care Clinics in your area.
        </p>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Search */}
        <div className="relative w-full sm:w-96">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by hospital name or specialty (e.g. burn, ICU, trauma)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-800 rounded-xl text-xs sm:text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 border border-slate-200 dark:border-slate-700 outline-none focus:border-brand-500"
          />
        </div>

        {/* 24/7 Filter Toggle */}
        <label className="flex items-center space-x-2 text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={emergencyOnly}
            onChange={(e) => setEmergencyOnly(e.target.checked)}
            className="w-4 h-4 text-emergency-600 rounded focus:ring-emergency-500 cursor-pointer"
          />
          <span>Show 24/7 Emergency Rooms Only</span>
        </label>
      </div>

      {/* Hospital Cards Grid */}
      {loading ? (
        <div className="py-16 text-center text-slate-500 animate-pulse">
          Loading nearby healthcare directory...
        </div>
      ) : hospitals.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {hospitals.map((hosp) => (
            <div
              key={hosp.id}
              className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-md hover:shadow-lg transition space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                {/* Top badges */}
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-snug">
                      {hosp.name}
                    </h3>
                    <p className="text-xs text-brand-600 dark:text-brand-400 font-semibold mt-0.5">
                      {hosp.type}
                    </p>
                  </div>

                  <span className="flex-shrink-0 text-xs font-black px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                    ~{hosp.distanceKm} km away
                  </span>
                </div>

                {/* Address */}
                <div className="flex items-start space-x-2 text-xs text-slate-600 dark:text-slate-400">
                  <MapPin className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 text-slate-400" />
                  <span>{hosp.address}</span>
                </div>

                {/* 24/7 status */}
                <div className="flex items-center space-x-2 text-xs">
                  {hosp.emergencyOpen24x7 ? (
                    <span className="inline-flex items-center space-x-1 font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-0.5 rounded-md border border-emerald-200 dark:border-emerald-800">
                      <Clock className="w-3 h-3" />
                      <span>Open 24/7 Emergency Room</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center space-x-1 font-medium text-slate-500 bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 rounded-md">
                      <Clock className="w-3 h-3" />
                      <span>{hosp.operatingHours || 'Outpatient Hours'}</span>
                    </span>
                  )}
                </div>

                {/* Services tags */}
                <div className="pt-1 flex flex-wrap gap-1.5">
                  {hosp.availableServices.map((svc, i) => (
                    <span
                      key={i}
                      className="text-[11px] font-medium bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 px-2 py-0.5 rounded-md"
                    >
                      {svc}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={() => openEmergencyCallModal(hosp.name, hosp.emergencyPhone || hosp.phone)}
                  className="py-2.5 px-3 rounded-xl bg-emergency-600 hover:bg-emergency-700 text-white font-bold text-xs shadow transition flex items-center justify-center space-x-1.5 active:scale-95"
                >
                  <Phone className="w-3.5 h-3.5 fill-current" />
                  <span>Call Hospital</span>
                </button>

                <button
                  onClick={() => handleOpenMaps(hosp.address, hosp.name)}
                  className="py-2.5 px-3 rounded-xl border border-slate-300 dark:border-slate-700 font-bold text-xs text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition flex items-center justify-center space-x-1.5"
                >
                  <Navigation className="w-3.5 h-3.5 text-brand-600" />
                  <span>Directions</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="p-12 text-center bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800">
          <AlertCircle className="w-10 h-10 text-slate-400 mx-auto mb-2" />
          <h3 className="text-base font-bold text-slate-800 dark:text-slate-200">
            No healthcare facilities match your search filter.
          </h3>
          <button
            onClick={() => {
              setSearchQuery('');
              setEmergencyOnly(false);
            }}
            className="mt-3 text-xs font-bold text-brand-600 underline"
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
}
