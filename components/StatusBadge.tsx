import React, { useState, useEffect } from 'react';

const StatusBadge: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const checkStatus = () => {
      const now = new Date();
      const day = now.getDay(); // 0 is Sunday, 6 is Saturday
      const hour = now.getHours();
      
      // Mon (1) to Sat (6), 9h to 20h
      // Note: 20h means strictly before 20:00:00? Usually means up to 19:59.
      // If closing is 20h, we usually check < 20.
      const isWorkDay = day >= 1 && day <= 6;
      const isWorkHour = hour >= 9 && hour < 20;

      setIsOpen(isWorkDay && isWorkHour);
    };

    checkStatus();
    const interval = setInterval(checkStatus, 60000); // Check every minute
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium border ${
      isOpen ? 'bg-green-100 text-green-800 border-green-200' : 'bg-red-100 text-red-800 border-red-200'
    }`}>
      <span className={`relative flex h-3 w-3`}>
        <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
           isOpen ? 'bg-green-500' : 'bg-red-500'
        }`}></span>
        <span className={`relative inline-flex rounded-full h-3 w-3 ${
           isOpen ? 'bg-green-500' : 'bg-red-500'
        }`}></span>
      </span>
      <span>
        {isOpen ? 'Aberto Agora' : 'Fechado Agora'} • Seg-Sáb 09h-20h
      </span>
    </div>
  );
};

export default StatusBadge;
