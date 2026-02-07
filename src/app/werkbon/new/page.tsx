'use client';

import { useState, useRef } from 'react';

interface Material {
  id: string;
  name: string;
  quantity: number;
  unitPrice: number;
}

export default function NewWerkbonPage() {
  const [step, setStep] = useState(1);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  
  const [formData, setFormData] = useState({
    customerName: '',
    customerPhone: '',
    customerAddress: '',
    description: '',
    hoursWorked: '',
    hourlyRate: '55',
    notes: '',
  });
  
  const [materials, setMaterials] = useState<Material[]>([]);
  const [newMaterial, setNewMaterial] = useState({ name: '', quantity: 1, unitPrice: 0 });
  const [signature, setSignature] = useState<string | null>(null);
  const [isComplete, setIsComplete] = useState(false);

  const laborCost = (parseFloat(formData.hoursWorked) || 0) * (parseFloat(formData.hourlyRate) || 0);
  const materialCost = materials.reduce((sum, m) => sum + m.quantity * m.unitPrice, 0);
  const totalExVat = laborCost + materialCost;
  const vatAmount = totalExVat * 0.21;
  const totalIncVat = totalExVat + vatAmount;

  const addMaterial = () => {
    if (newMaterial.name) {
      setMaterials([...materials, { ...newMaterial, id: Date.now().toString() }]);
      setNewMaterial({ name: '', quantity: 1, unitPrice: 0 });
    }
  };

  const removeMaterial = (id: string) => {
    setMaterials(materials.filter(m => m.id !== id));
  };

  // Signature canvas functions
  const startDrawing = (e: React.TouchEvent | React.MouseEvent) => {
    setIsDrawing(true);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    const rect = canvas.getBoundingClientRect();
    const x = 'touches' in e ? e.touches[0].clientX - rect.left : e.clientX - rect.left;
    const y = 'touches' in e ? e.touches[0].clientY - rect.top : e.clientY - rect.top;
    
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const draw = (e: React.TouchEvent | React.MouseEvent) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    const rect = canvas.getBoundingClientRect();
    const x = 'touches' in e ? e.touches[0].clientX - rect.left : e.clientX - rect.left;
    const y = 'touches' in e ? e.touches[0].clientY - rect.top : e.clientY - rect.top;
    
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
    const canvas = canvasRef.current;
    if (canvas) {
      setSignature(canvas.toDataURL());
    }
  };

  const clearSignature = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setSignature(null);
  };

  const initCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
  };

  const handleSubmit = async () => {
    // Simulate save
    await new Promise(r => setTimeout(r, 1000));
    setIsComplete(true);
  };

  if (isComplete) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-lg p-8 max-w-md w-full text-center">
          <div className="text-6xl mb-4">✅</div>
          <h1 className="text-2xl font-bold mb-2">Werkbon Opgeslagen!</h1>
          <p className="text-gray-600 mb-4">Bonnummer: WB-2026-0001</p>
          <div className="bg-blue-50 rounded-lg p-4 text-left mb-6">
            <p className="font-semibold">{formData.customerName}</p>
            <p className="text-gray-600">{formData.description}</p>
            <p className="text-blue-600 font-bold mt-2">€{totalIncVat.toFixed(2)} incl. BTW</p>
          </div>
          <div className="flex gap-2">
            <button className="flex-1 py-2 bg-blue-600 text-white rounded-lg">
              📄 Download PDF
            </button>
            <button className="flex-1 py-2 border rounded-lg">
              📧 Verstuur
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-blue-600 text-white py-4 sticky top-0 z-10">
        <div className="max-w-lg mx-auto px-4 flex justify-between items-center">
          <h1 className="text-xl font-bold">📋 Nieuwe Werkbon</h1>
          <span className="text-blue-200">Stap {step}/3</span>
        </div>
      </div>

      <div className="max-w-lg mx-auto px-4 py-6">
        {/* Step 1: Customer & Work */}
        {step === 1 && (
          <div className="bg-white rounded-xl shadow-sm p-6 space-y-4">
            <h2 className="text-lg font-semibold">Klantgegevens</h2>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Naam klant *</label>
              <input
                type="text"
                value={formData.customerName}
                onChange={e => setFormData({...formData, customerName: e.target.value})}
                className="w-full px-3 py-2 border rounded-lg"
                placeholder="Jan Jansen"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Telefoon</label>
              <input
                type="tel"
                value={formData.customerPhone}
                onChange={e => setFormData({...formData, customerPhone: e.target.value})}
                className="w-full px-3 py-2 border rounded-lg"
                placeholder="06-12345678"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Adres werklocatie</label>
              <input
                type="text"
                value={formData.customerAddress}
                onChange={e => setFormData({...formData, customerAddress: e.target.value})}
                className="w-full px-3 py-2 border rounded-lg"
                placeholder="Hoofdstraat 1, Amsterdam"
              />
            </div>

            <hr className="my-4" />

            <h2 className="text-lg font-semibold">Werkzaamheden</h2>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Omschrijving *</label>
              <textarea
                value={formData.description}
                onChange={e => setFormData({...formData, description: e.target.value})}
                className="w-full px-3 py-2 border rounded-lg"
                rows={3}
                placeholder="Lekkage verholpen onder wastafel, nieuwe sifon geplaatst"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Uren gewerkt</label>
                <input
                  type="number"
                  step="0.5"
                  value={formData.hoursWorked}
                  onChange={e => setFormData({...formData, hoursWorked: e.target.value})}
                  className="w-full px-3 py-2 border rounded-lg"
                  placeholder="2.5"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Uurtarief (€)</label>
                <input
                  type="number"
                  value={formData.hourlyRate}
                  onChange={e => setFormData({...formData, hourlyRate: e.target.value})}
                  className="w-full px-3 py-2 border rounded-lg"
                />
              </div>
            </div>

            <button
              onClick={() => setStep(2)}
              disabled={!formData.customerName || !formData.description}
              className="w-full py-3 bg-blue-600 text-white rounded-lg font-semibold disabled:opacity-50"
            >
              Verder → Materiaal
            </button>
          </div>
        )}

        {/* Step 2: Materials */}
        {step === 2 && (
          <div className="bg-white rounded-xl shadow-sm p-6 space-y-4">
            <h2 className="text-lg font-semibold">Materiaal</h2>
            
            {/* Add material form */}
            <div className="flex gap-2">
              <input
                type="text"
                value={newMaterial.name}
                onChange={e => setNewMaterial({...newMaterial, name: e.target.value})}
                className="flex-1 px-3 py-2 border rounded-lg text-sm"
                placeholder="Materiaal naam"
              />
              <input
                type="number"
                value={newMaterial.quantity}
                onChange={e => setNewMaterial({...newMaterial, quantity: parseInt(e.target.value) || 1})}
                className="w-16 px-2 py-2 border rounded-lg text-sm"
                min="1"
              />
              <input
                type="number"
                value={newMaterial.unitPrice || ''}
                onChange={e => setNewMaterial({...newMaterial, unitPrice: parseFloat(e.target.value) || 0})}
                className="w-20 px-2 py-2 border rounded-lg text-sm"
                placeholder="€"
              />
              <button
                onClick={addMaterial}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg"
              >
                +
              </button>
            </div>

            {/* Materials list */}
            {materials.length > 0 ? (
              <div className="space-y-2">
                {materials.map(m => (
                  <div key={m.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <span className="font-medium">{m.name}</span>
                      <span className="text-gray-500 ml-2">×{m.quantity}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium">€{(m.quantity * m.unitPrice).toFixed(2)}</span>
                      <button onClick={() => removeMaterial(m.id)} className="text-red-500">✕</button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-4">Geen materiaal toegevoegd</p>
            )}

            {/* Totals */}
            <div className="bg-gray-50 rounded-lg p-4 space-y-2">
              <div className="flex justify-between">
                <span>Arbeid ({formData.hoursWorked || 0}u × €{formData.hourlyRate})</span>
                <span>€{laborCost.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Materiaal</span>
                <span>€{materialCost.toFixed(2)}</span>
              </div>
              <hr />
              <div className="flex justify-between">
                <span>Subtotaal</span>
                <span>€{totalExVat.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-500">
                <span>BTW 21%</span>
                <span>€{vatAmount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-bold text-lg">
                <span>Totaal</span>
                <span className="text-blue-600">€{totalIncVat.toFixed(2)}</span>
              </div>
            </div>

            <div className="flex gap-2">
              <button onClick={() => setStep(1)} className="flex-1 py-3 border rounded-lg">
                ← Terug
              </button>
              <button onClick={() => { setStep(3); setTimeout(initCanvas, 100); }} className="flex-1 py-3 bg-blue-600 text-white rounded-lg font-semibold">
                Verder → Ondertekenen
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Signature */}
        {step === 3 && (
          <div className="bg-white rounded-xl shadow-sm p-6 space-y-4">
            <h2 className="text-lg font-semibold">Handtekening Klant</h2>
            
            <div className="bg-gray-50 rounded-lg p-4 mb-4">
              <p className="text-sm text-gray-600 mb-2">Overzicht:</p>
              <p className="font-semibold">{formData.customerName}</p>
              <p className="text-gray-600">{formData.description}</p>
              <p className="text-blue-600 font-bold mt-2">€{totalIncVat.toFixed(2)} incl. BTW</p>
            </div>

            <p className="text-sm text-gray-500">Laat de klant hieronder tekenen:</p>
            
            <div className="border-2 border-dashed border-gray-300 rounded-lg overflow-hidden">
              <canvas
                ref={canvasRef}
                width={350}
                height={150}
                className="w-full bg-white touch-none"
                onMouseDown={startDrawing}
                onMouseMove={draw}
                onMouseUp={stopDrawing}
                onMouseLeave={stopDrawing}
                onTouchStart={startDrawing}
                onTouchMove={draw}
                onTouchEnd={stopDrawing}
              />
            </div>
            
            <button onClick={clearSignature} className="text-sm text-gray-500 underline">
              Wissen en opnieuw
            </button>

            <div className="flex gap-2">
              <button onClick={() => setStep(2)} className="flex-1 py-3 border rounded-lg">
                ← Terug
              </button>
              <button
                onClick={handleSubmit}
                disabled={!signature}
                className="flex-1 py-3 bg-green-600 text-white rounded-lg font-semibold disabled:opacity-50"
              >
                ✓ Werkbon Afronden
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
