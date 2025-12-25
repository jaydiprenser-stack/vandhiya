
import React, { useState, useEffect } from 'react';

const Countdown: React.FC = () => {
  const targetDate = new Date('2026-03-18T08:00:00');
  const [timeLeft, setTimeLeft] = useState<{days: number, hours: number, minutes: number, seconds: number}>({
    days: 0, hours: 0, minutes: 0, seconds: 0
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const difference = targetDate.getTime() - now.getTime();

      if (difference <= 0) {
        clearInterval(timer);
      } else {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const Unit = ({ value, label }: { value: number, label: string }) => (
    <div className="flex flex-col items-center bg-orange-100 rounded-lg p-3 min-w-[70px] border border-orange-200 shadow-sm">
      <span className="text-2xl font-bold text-orange-800">{value}</span>
      <span className="text-xs uppercase text-orange-600 font-medium">{label}</span>
    </div>
  );

  return (
    <div className="flex justify-center gap-3 my-6">
      <Unit value={timeLeft.days} label="દિવસ" />
      <Unit value={timeLeft.hours} label="કલાક" />
      <Unit value={timeLeft.minutes} label="મિનિટ" />
      <Unit value={timeLeft.seconds} label="સેકન્ડ" />
    </div>
  );
};

export default Countdown;
