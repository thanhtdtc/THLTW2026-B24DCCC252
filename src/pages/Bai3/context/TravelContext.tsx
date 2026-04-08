import React, { createContext, useState, ReactNode } from 'react';
import { Destination, initialDestinations } from '../data/mockData';

// Mở rộng Destination cho Lịch trình (thêm id độc nhất và ngày)
export interface ItineraryItem extends Destination {
  uuid: string; 
  day: number;
}

interface TravelContextType {
  destinations: Destination[];
  itinerary: ItineraryItem[];
  budget: number;
  setBudget: (val: number) => void;
  addToItinerary: (dest: Destination, day: number) => void;
  removeFromItinerary: (uuid: string) => void;
  updateItineraryDay: (uuid: string, newDay: number) => void;
  setDestinations: React.Dispatch<React.SetStateAction<Destination[]>>;
}

export const TravelContext = createContext<TravelContextType | undefined>(undefined);

export const TravelProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [destinations, setDestinations] = useState<Destination[]>(initialDestinations);
  const [itinerary, setItinerary] = useState<ItineraryItem[]>([]);
  const [budget, setBudget] = useState<number>(10000000); 

  const addToItinerary = (dest: Destination, day: number) => {
    setItinerary([...itinerary, { ...dest, uuid: Math.random().toString(), day }]);
  };

  const removeFromItinerary = (uuid: string) => {
    setItinerary(itinerary.filter(i => i.uuid !== uuid));
  };

  // Hàm updateItineraryDay đã được thêm vào đây
  const updateItineraryDay = (uuid: string, newDay: number) => {
    setItinerary(itinerary.map(i => i.uuid === uuid ? { ...i, day: newDay } : i));
  };

  return (
    <TravelContext.Provider value={{ 
      destinations, setDestinations, 
      itinerary, budget, setBudget, 
      addToItinerary, removeFromItinerary, updateItineraryDay 
    }}>
      {children}
    </TravelContext.Provider>
  );
};