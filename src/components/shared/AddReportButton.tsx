import React, { useState } from 'react';
import Modal from './Modal';
import ReportForm from './forms/ReportForm';
import { PenLine } from 'lucide-react';

const AddReportButton: React.FC = () => {
  const [open, setOpen] = useState(false);

  return (
    <Modal
      open={open}
      onOpenChange={setOpen}
      title="Написать отчет"
      description="Расскажите сообществу о вашей последней рыбалке"
      trigger={
        <button className="relative bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 px-8 rounded-2xl transition-all shadow-lg shadow-orange-500/20 flex items-center gap-2 group overflow-hidden">
          <div className="absolute inset-0 bg-white/20 scale-0 group-hover:scale-150 transition-transform duration-700 rounded-full" />
          <div className="absolute inset-0 animate-ping bg-orange-500/40 rounded-2xl -z-10" />
          <PenLine size={20} className="relative z-10" />
          <span className="relative z-10">Написать отчет</span>
        </button>
      }
    >
      <ReportForm onSuccess={() => setOpen(false)} />
    </Modal>
  );
};

export default AddReportButton;
