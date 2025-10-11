import FingerprintDisplay from './components/fingerprint-display';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 bg-gray-800">
      <FingerprintDisplay />
    </main>
  );
}
