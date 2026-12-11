import React, { createContext, useContext, useState, useEffect } from 'react';
import { fetchEmergencyContacts } from '../services/api.js';

const EmergencyContext = createContext(null);

export function EmergencyProvider({ children }) {
  const [activeCountry, setActiveCountry] = useState(() => {
    return localStorage.getItem('lifeaid_country') || 'Universal';
  });

  const [countriesList, setCountriesList] = useState([]);
  const [currentNumbers, setCurrentNumbers] = useState({
    universal: '112',
    ambulance: '112',
    police: '112',
    fire: '112',
    poisonControl: '+1-800-222-1222'
  });

  const [isEmergencyModalOpen, setIsEmergencyModalOpen] = useState(false);
  const [modalCallInfo, setModalCallInfo] = useState(null);

  useEffect(() => {
    async function loadContacts() {
      try {
        const data = await fetchEmergencyContacts();
        if (data && data.countries) {
          setCountriesList(data.countries);
          const found = data.countries.find(c => c.code === activeCountry) || data.countries[0];
          if (found) {
            setCurrentNumbers(found);
          }
        }
      } catch (err) {
        console.warn('Could not load online emergency configs, using fallback.', err);
      }
    }
    loadContacts();
  }, [activeCountry]);

  const selectCountry = (code) => {
    setActiveCountry(code);
    localStorage.setItem('lifeaid_country', code);
    const found = countriesList.find(c => c.code === code);
    if (found) {
      setCurrentNumbers(found);
    }
  };

  const openEmergencyCallModal = (serviceName, number) => {
    setModalCallInfo({
      serviceName: serviceName || 'Emergency Dispatch',
      number: number || currentNumbers.universal || '112'
    });
    setIsEmergencyModalOpen(true);
  };

  const closeEmergencyCallModal = () => {
    setIsEmergencyModalOpen(false);
    setModalCallInfo(null);
  };

  return (
    <EmergencyContext.Provider
      value={{
        activeCountry,
        selectCountry,
        countriesList,
        currentNumbers,
        isEmergencyModalOpen,
        modalCallInfo,
        openEmergencyCallModal,
        closeEmergencyCallModal
      }}
    >
      {children}
    </EmergencyContext.Provider>
  );
}

export function useEmergency() {
  const context = useContext(EmergencyContext);
  if (!context) {
    throw new Error('useEmergency must be used within an EmergencyProvider');
  }
  return context;
}
