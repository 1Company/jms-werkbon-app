'use client';

import { useState } from 'react';
import Link from 'next/link';

interface Werkbon {
  id: string;
  bonNumber: string;
  customerName: string;
  description: string;
  date: string;
  totalIncVat: number;
  status: 'draft' | 'signed' | 'invoiced';
}

const DEMO_WERKBONNEN: Werkbon[] = [
  { id: '1', bonNumber: 'WB-2026-0001', customerName: 'Jan Jansen', description: 'Lekkage verholpen', date: '2026-02-07', totalIncVat: 182.35, status: 'signed' },
  { id: '2', bonNumber: 'WB-2026-0002', customerName: 'Maria de Vries', description: 'Stopcontact geplaatst', date: '2026-02-06', totalIncVat: 96.80, status: 'invoiced' },
  { id: '3', bonNumber: 'WB-2026-0003', customerName: 'Peter Bakker', description: 'CV-ketel onderhoud', date: '2026-02-06', totalIncVat: 145.20, status: 'signed' },
  { id: '4', bonNumber: 'WB-2026-0004', customerName: 'Anna Smit', description: 'Kraan vervangen keuken', date: '2026-02-05', totalIncVat: 211.75, status: 'draft' },
];

export default function AdminPage() {
  const [werkbonnen] = useState<Werkbon[]>(DEMO_WERKBONNEN);
  const [filter, setFilter] = useState<string>('all');

  const filtered = filter === 'all' ? werkbonnen : werkbonnen.filter(w => w.status === filter);
  const weekTotal = werkbonnen.reduce((sum, w) => sum + w.totalIncVat, 0);

  const statusColors = {
    draft: 'bg-yellow-100 text-yellow-800',
    signed: 'bg-green-100 text-green-800',
    invoiced: 'bg-blue-100 text-blue-800',
  };

  const statusLabels = {
    draft: 'Concept',
    signed: 'Getekend',
    invoiced: 'Gefactureerd',
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold text-blue-600">📋 WerkbonApp</h1>
          <Link 
            href="/werkbon/new"
            className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium"
          >
            + Nieuwe Bon
          </Link>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-lg p-4 border">
            <div className="text-2xl font-bold text-blue-600">{werkbonnen.length}</div>
            <div className="text-sm text-gray-500">Deze week</div>
          </div>
          <div className="bg-white rounded-lg p-4 border">
            <div className="text-2xl font-bold text-green-600">€{weekTotal.toFixed(0)}</div>
            <div className="text-sm text-gray-500">Omzet</div>
          </div>
          <div className="bg-white rounded-lg p-4 border">
            <div className="text-2xl font-bold text-yellow-600">
              {werkbonnen.filter(w => w.status === 'draft').length}
            </div>
            <div className="text-sm text-gray-500">Te ondertekenen</div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
          {['all', 'draft', 'signed', 'invoiced'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap ${
                filter === f 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-white border text-gray-600'
              }`}
            >
              {f === 'all' ? 'Alles' : statusLabels[f as keyof typeof statusLabels]}
            </button>
          ))}
        </div>

        {/* List */}
        <div className="space-y-3">
          {filtered.map(bon => (
            <div key={bon.id} className="bg-white rounded-lg border p-4 hover:shadow-md transition">
              <div className="flex justify-between items-start">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-sm text-gray-500">{bon.bonNumber}</span>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusColors[bon.status]}`}>
                      {statusLabels[bon.status]}
                    </span>
                  </div>
                  <div className="font-semibold mt-1">{bon.customerName}</div>
                  <div className="text-gray-600 text-sm">{bon.description}</div>
                  <div className="text-gray-400 text-sm mt-1">{bon.date}</div>
                </div>
                <div className="text-right">
                  <div className="text-xl font-bold text-blue-600">€{bon.totalIncVat.toFixed(2)}</div>
                  <div className="flex gap-1 mt-2">
                    <button className="p-2 text-gray-400 hover:text-blue-600">📄</button>
                    <button className="p-2 text-gray-400 hover:text-blue-600">📧</button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            Geen werkbonnen gevonden
          </div>
        )}
      </div>
    </div>
  );
}
