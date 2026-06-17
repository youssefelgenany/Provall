import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.provall.warehouse',
  appName: 'Provall Warehouse',
  webDir: 'dist/Provall.Warehouse/browser',
  server: {
    androidScheme: 'https'
  },
  android: {
    allowMixedContent: true
  }
};

export default config;
