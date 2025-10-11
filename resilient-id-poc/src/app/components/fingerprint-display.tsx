"use client";

import { useEffect, useState } from 'react';
import { DeviceData, getDeviceData } from '@/lib/data-collection';
import { generateFingerprint } from '@/lib/fingerprinting';

const FingerprintDisplay = () => {
  const [deviceData, setDeviceData] = useState<DeviceData | null>(null);
  const [fingerprint, setFingerprint] = useState<string>('');
  const [error, setError] = useState<string>('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = getDeviceData();
        setDeviceData(data);
        const fp = await generateFingerprint(data);
        setFingerprint(fp);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An unknown error occurred');
      }
    };

    fetchData();
  }, []);

  if (error) {
    return <div className="text-red-500">Error: {error}</div>;
  }

  if (!deviceData) {
    return <div>Loading device data...</div>;
  }

  return (
    <div className="container mx-auto p-4 bg-gray-900 text-white rounded-lg shadow-lg">
      <h1 className="text-2xl font-bold mb-4 text-center">Resilient User ID Fingerprint</h1>

      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-2">Generated Fingerprint:</h2>
        <p className="font-mono break-all bg-gray-800 p-2 rounded">{fingerprint || 'Generating...'}</p>
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-2">Collected Device Data:</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-gray-800 p-4 rounded">
          {Object.entries(deviceData).map(([key, value]) => (
            <div key={key} className="p-2 border-b border-gray-700">
              <strong className="capitalize text-gray-400">{key.replace(/([A-Z])/g, ' $1')}: </strong>
              <span className="font-mono break-all">{value.toString()}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FingerprintDisplay;
