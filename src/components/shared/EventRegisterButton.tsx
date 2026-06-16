import React, { useState } from 'react';
import Modal from './Modal';
import EventRegistrationForm from './forms/EventRegistrationForm';
import { CalendarCheck } from 'lucide-react';

interface Props {
  eventTitle: string;
}

const EventRegisterButton: React.FC<Props> = ({ eventTitle }) => {
  const [open, setOpen] = useState(false);

  return (
    <Modal
      open={open}
      onOpenChange={setOpen}
      title="Регистрация на событие"
      description="Заполните данные для участия"
      trigger={
        <button className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-orange-500/20 flex items-center justify-center gap-2">
          <CalendarCheck size={20} />
          <span>Принять участие</span>
        </button>
      }
    >
      <EventRegistrationForm
        eventTitle={eventTitle}
        onSuccess={() => setOpen(false)}
      />
    </Modal>
  );
};

export default EventRegisterButton;
