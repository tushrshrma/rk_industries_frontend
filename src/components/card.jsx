import React from 'react';

const Card = ({ title, children }) => {
  return (
    <div className="bg-white min-w-fit min-h-fit rounded-xl shadow p-5 hover:shadow-md transition">
      {title && <h2 className="text-xl font-semibold text-gray-600 mb-3">{title}</h2>}
      <div className="text-gray-700 text-sm space-y-1">{children}</div>
    </div>
  );
};

export default Card;
