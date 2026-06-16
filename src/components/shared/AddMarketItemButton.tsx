import React, { useState } from 'react';
import Modal from './Modal';
import MarketForm from './forms/MarketForm';
import { PlusCircle } from 'lucide-react';

const AddMarketItemButton: React.FC = () => {
  const [open, setOpen] = useState(false);

  return (
    <Modal
      open={open}
      onOpenChange={setOpen}
      title="Разместить объявление"
      description="Продайте ненужные снасти тем, кому они пригодятся"
      trigger={
        <button className="bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 px-8 rounded-2xl transition-all shadow-lg flex items-center gap-2">
          <PlusCircle size={20} />
          <span>Разместить объявление</span>
        </button>
      }
    >
      <MarketForm onSuccess={() => setOpen(false)} />
    </Modal>
  );
};

export default AddMarketItemButton;
