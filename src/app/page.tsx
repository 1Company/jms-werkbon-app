'use client';

import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero */}
      <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="max-w-6xl mx-auto px-4 py-20 text-center">
          <h1 className="text-5xl font-bold mb-6">📋 WerkbonApp</h1>
          <p className="text-xl mb-8 text-blue-100">
            Digitale werkbonnen voor loodgieters, elektriciens en vakmensen.
            <br />Klant tekent op je telefoon. Direct PDF.
          </p>
          <div className="flex gap-4 justify-center">
            <Link 
              href="/werkbon/new"
              className="bg-white text-blue-700 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50"
            >
              Nieuwe Werkbon
            </Link>
            <Link 
              href="/admin"
              className="border-2 border-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10"
            >
              Mijn Bonnen
            </Link>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Stop met papieren bonnetjes</h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <div className="text-4xl mb-4">📱</div>
            <h3 className="text-xl font-semibold mb-2">Mobiel Invullen</h3>
            <p className="text-gray-600">
              Vul de werkbon in op locatie. Uren, materiaal, alles direct vastleggen.
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <div className="text-4xl mb-4">✍️</div>
            <h3 className="text-xl font-semibold mb-2">Digitale Handtekening</h3>
            <p className="text-gray-600">
              Klant tekent op je telefoon. Rechtsgeldig en netjes.
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <div className="text-4xl mb-4">📄</div>
            <h3 className="text-xl font-semibold mb-2">Direct PDF</h3>
            <p className="text-gray-600">
              Werkbon automatisch als PDF. Naar klant én je boekhouder.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <div className="text-4xl mb-4">📸</div>
            <h3 className="text-xl font-semibold mb-2">Foto's Toevoegen</h3>
            <p className="text-gray-600">
              Maak foto's van het werk. Bewijs en documentatie in één.
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <div className="text-4xl mb-4">💰</div>
            <h3 className="text-xl font-semibold mb-2">Automatische Berekening</h3>
            <p className="text-gray-600">
              Uren × tarief + materiaal = totaal. Inclusief BTW.
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <div className="text-4xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold mb-2">Alles Terugvinden</h3>
            <p className="text-gray-600">
              Zoek op klant, datum of bonnummer. Nooit meer kwijt.
            </p>
          </div>
        </div>
      </div>

      {/* Pricing */}
      <div className="bg-gray-100 py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Simpele Prijzen</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-sm border">
              <h3 className="text-xl font-semibold mb-2">ZZP</h3>
              <div className="text-4xl font-bold text-blue-600 mb-4">€15<span className="text-lg text-gray-500">/mnd</span></div>
              <ul className="space-y-2 text-gray-600">
                <li>✓ Onbeperkt werkbonnen</li>
                <li>✓ Digitale handtekening</li>
                <li>✓ PDF export</li>
                <li>✓ Foto's toevoegen</li>
              </ul>
            </div>
            
            <div className="bg-blue-600 text-white p-8 rounded-xl shadow-lg">
              <h3 className="text-xl font-semibold mb-2">Team</h3>
              <div className="text-4xl font-bold mb-4">€29<span className="text-lg text-blue-200">/mnd</span></div>
              <ul className="space-y-2 text-blue-100">
                <li>✓ Alles van ZZP</li>
                <li>✓ Tot 3 gebruikers</li>
                <li>✓ Klantendatabase</li>
                <li>✓ Facturatie export</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <footer className="bg-gray-800 text-gray-400 py-8">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p>© 2026 WerkbonApp - Een JMS Product</p>
        </div>
      </footer>
    </main>
  );
}
