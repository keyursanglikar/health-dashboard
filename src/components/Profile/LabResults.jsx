import React from 'react';

const LabResults = ({ results }) => {
  // Add console log to debug
  console.log('LabResults received:', results);
  
  // Check if results exist and is an array
  if (!results || !Array.isArray(results) || results.length === 0) {
    return (
      <section className="lab-results">
        <h2>Lab Results</h2>
        <p>No lab results available</p>
      </section>
    );
  }

  return (
    <section className="lab-results">
      <h2>Lab Results</h2>
      <ul className="lab-list">
        {results.map((item, index) => {
          // Handle both string items and object items
          let displayText = '';
          
          if (typeof item === 'string') {
            displayText = item;
          } else if (item && typeof item === 'object') {
            // If it's an object, try to get a string representation
            displayText = item.name || item.test || item.result || JSON.stringify(item);
          } else {
            displayText = String(item);
          }
          
          return (
            <li key={index} className="lab-item">
              <span className="lab-name">{displayText}</span>
              <span className="lab-ellipsis">
                <svg width="20" height="20" viewBox="0 0 20 20">
                  <path d="M190-765.45a1.282,1.282,0,0,1-.449-.077,1.106,1.106,0,0,1-.395-.264l-4.146-4.146a.94.94,0,0,1-.294-.7,1.025,1.025,0,0,1,.294-.709,1.019,1.019,0,0,1,.713-.321.944.944,0,0,1,.713.3L189-768.8V-779a.968.968,0,0,1,.287-.713A.968.968,0,0,1,190-780a.968.968,0,0,1,.713.287A.968.968,0,0,1,191-779v10.2l2.564-2.564a.952.952,0,0,1,.706-.294,1,1,0,0,1,.719.314,1.044,1.044,0,0,1,.3.7.932.932,0,0,1-.3.7l-4.146,4.146a1.1,1.1,0,0,1-.395.264A1.282,1.282,0,0,1,190-765.45Z" transform="translate(-180.001 779.999)" fill="#072635"/>
                </svg>
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default LabResults;