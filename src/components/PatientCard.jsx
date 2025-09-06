import React from "react";

const PatientCard = ({ title, description, footer }) => {
  return (
    <div className="widget">
      <h3 className="text-lg font-bold">{title}</h3>
      <p className="mt-2">{description}</p>
      {footer && <div className="mt-2 text-sm text-gray-600">{footer}</div>}
    </div>
  );
};

export default PatientCard;
