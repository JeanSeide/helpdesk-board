'use client';

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import TicketList from './TicketList';
import StatusFilter from './StatusFilter';
import PriorityFilter from './PriorityFilter';
import SearchBox from './SearchBox';
import MyQueueSummary from './MyQueueSummary';
import StatusMessage from './StatusMessage';
import { priorityOrder, statusOrder } from '../lib/severity';

const Board = () => {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({ status: 'All', priority: 'All' });
  const [search, setSearch] = useState('');
  const [queue, setQueue] = useState({});

  useEffect(() => {
    const fetchTickets = async () => {
      try {
        const response = await fetch('/api/tickets');
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data = await response.json();
        setTickets(data);
        setError(null);
      } catch (err) {
        setError('Unable to load tickets.');
      } finally {
        setLoading(false);
      }
    };
    fetchTickets();
  }, []);

  useEffect(() => {
    const getNextValue = (map, currentValue) => {
      const keys = Object.keys(map);
      const currentIndex = keys.indexOf(currentValue);
      const nextIndex = (currentIndex + 1) % keys.length;
      return keys[nextIndex];
    };

    const interval = setInterval(() => {
      setTickets(prevTickets => {
        if (prevTickets.length === 0) return prevTickets;

        const randomIndex = Math.floor(Math.random() * prevTickets.length);
        const ticketToUpdate = prevTickets[randomIndex];
        const updateType = Math.floor(Math.random() * 2);
        const updatedTicket = { ...ticketToUpdate };

        if (updateType === 0) {
          updatedTicket.status = getNextValue(statusOrder, ticketToUpdate.status);
        } else {
          updatedTicket.priority = getNextValue(priorityOrder, ticketToUpdate.priority);
        }

        updatedTicket.updatedAt = new Date().toISOString();

        return prevTickets.map((t, index) =>
          index === randomIndex ? updatedTicket : t
        );
      });
    }, Math.floor(Math.random() * 4000) + 6000);

    return () => clearInterval(interval);
  }, []);

  const handleFilterChange = (name, value) => {
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const handleSearchChange = (value) => {
    setSearch(value);
  };

  const handleAddToQueue = (ticketId) => {
    setQueue(prev => (prev[ticketId] ? prev : { ...prev, [ticketId]: true }));
  };

  const handleRemoveFromQueue = (ticketId) => {
    setQueue(prev => {
      const newQueue = { ...prev };
      delete newQueue[ticketId];
      return newQueue;
    });
  };

  const handleClearQueue = () => {
    setQueue({});
  };

  const visibleTickets = useMemo(() => {
    const { status, priority } = filters;
    const lowerCaseSearch = search.toLowerCase();

    return tickets.filter(ticket => {
      const statusMatch = status === 'All' || ticket.status === status;
      const priorityMatch = priority === 'All' || ticket.priority === priority;
      const searchMatch =
        ticket.title.toLowerCase().includes(lowerCaseSearch) ||
        ticket.description.toLowerCase().includes(lowerCaseSearch);

      return statusMatch && priorityMatch && searchMatch;
    });
  }, [tickets, filters, search]);

  const queuedTicketIds = useMemo(() => Object.keys(queue), [queue]);
  const queuedTickets = useMemo(() => tickets.filter(t => queuedTicketIds.includes(t.id)), [tickets, queuedTicketIds]);

  const isEmpty = !loading && !error && visibleTickets.length === 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-4 p-4 bg-white shadow rounded-lg">
        <StatusFilter
          value={filters.status}
          onChange={(val) => handleFilterChange('status', val)}
        />
        <PriorityFilter
          value={filters.priority}
          onChange={(val) => handleFilterChange('priority', val)}
        />
        <SearchBox
          value={search}
          onChange={handleSearchChange}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3 space-y-4">
          <h2 className="text-2xl font-semibold text-gray-800">Tickets</h2>
          <StatusMessage loading={loading} error={error} isEmpty={isEmpty} />
          {!loading && !error && visibleTickets.length > 0 && (
            <TicketList
              tickets={visibleTickets}
              queue={queue}
              onAddToQueue={handleAddToQueue}
            />
          )}
        </div>
        <div className="lg:col-span-1">
          <MyQueueSummary
            queuedTickets={queuedTickets}
            onRemoveFromQueue={handleRemoveFromQueue}
            onClearQueue={handleClearQueue}
          />
        </div>
      </div>
    </div>
  );
};

export default Board;