import React from 'react';
import { CommandCenterProvider } from '../context/CommandCenterContext';
import { MonitorStripProvider } from '../context/MonitorStripContext';
import { UploadStripProvider } from '../context/UploadStripContext';
import { CommandCenterLayout } from '../components/layout/CommandCenterLayout';

export default function App() {
  return (
    <CommandCenterProvider>
      <MonitorStripProvider>
        <UploadStripProvider>
          <CommandCenterLayout />
        </UploadStripProvider>
      </MonitorStripProvider>
    </CommandCenterProvider>
  );
}
