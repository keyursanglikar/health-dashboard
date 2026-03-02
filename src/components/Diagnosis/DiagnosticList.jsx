import React from 'react';

const DiagnosticList = ({ diagnoses }) => {
  if (!diagnoses || diagnoses.length === 0) {
    return (
      <div className="diagnostic-list-section">
        <h3 className="diagnostic-title">Diagnostic List</h3>
        <p>No diagnostic data available</p>
      </div>
    );
  }

  const getStatusClass = (status) => {
    switch(status?.toLowerCase()) {
      case 'under observation': return 'observation';
      case 'cured': return 'cured';
      case 'inactive': return 'inactive';
      default: return '';
    }
  };

  return (
    <div className="diagnostic-list-section">
      <h3 className="diagnostic-title">Diagnostic List</h3>
      <div className="diagnostic-table-container">
        <table className="diagnostic-table">
          <thead>
            <tr>
              <th>Problem/Diagnosis</th>
              <th>Description</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {diagnoses.map((item, index) => (
              <tr key={index}>
                <td>{item.name}</td>
                <td>{item.description}</td>
                <td>
                  <span className={`status-badge ${getStatusClass(item.status)}`}>
                    {item.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DiagnosticList;