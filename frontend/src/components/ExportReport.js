import React, { useState } from 'react';
import './ExportReport.css';

function ExportReport({ locationId, locationName, date }) {
  const [exporting, setExporting] = useState(false);
  const [exportMessage, setExportMessage] = useState('');
  const [messageType, setMessageType] = useState(''); // 'success' or 'error'

  const handleExportToGoogleDrive = async () => {
    try {
      setExporting(true);
      setExportMessage('');
      
      const response = await fetch(
        `${process.env.REACT_APP_API_URL}/reports/export-to-drive`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            location_id: locationId,
            location_name: locationName,
            date: date
          })
        }
      );

      if (!response.ok) {
        throw new Error('Failed to export to Google Drive');
      }

      const data = await response.json();
      setMessageType('success');
      setExportMessage(`✓ Exported to Google Drive: ${locationName} - ${date}`);
    } catch (error) {
      setMessageType('error');
      setExportMessage(`✗ Error: ${error.message}`);
    } finally {
      setExporting(false);
    }
  };

  const handleDownloadCSV = async () => {
    try {
      const response = await fetch(
        `${process.env.REACT_APP_API_URL}/reports/daily?location_id=${locationId}&date=${date}&format=csv`
      );
      
      if (!response.ok) throw new Error('Failed to download');
      
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${locationName}-${date}.csv`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error('Download error:', error);
    }
  };

  return (
    <div className="export-report">
      <h3>Export Daily Report</h3>
      <div className="report-info">
        <p><strong>Location:</strong> {locationName}</p>
        <p><strong>Date:</strong> {new Date(date).toLocaleDateString()}</p>
      </div>

      <div className="export-buttons">
        <button
          className="btn-export btn-export-drive"
          onClick={handleExportToGoogleDrive}
          disabled={exporting}
        >
          {exporting ? 'Exporting...' : '☁️ Save to Google Drive'}
        </button>
        <button
          className="btn-export btn-export-csv"
          onClick={handleDownloadCSV}
        >
          📥 Download CSV
        </button>
      </div>

      {exportMessage && (
        <div className={`export-message export-${messageType}`}>
          {exportMessage}
        </div>
      )}
    </div>
  );
}

export default ExportReport;
