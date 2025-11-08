'use client';

import TicketCard from './TicketCard';

const TicketList = ({ tickets, queue, onAddToQueue }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
      {tickets.map(ticket => (
        <TicketCard
          key={ticket.id}
          ticket={ticket}
          isQueued={!!queue[ticket.id]}
          onAddToQueue={onAddToQueue}
        />
      ))}
    </div>
  );
};

export default TicketList;