import React, { createContext, useContext, useState, useCallback } from 'react';
import {
  getIncidents,
  getIncident,
  addIncident,
  updateIncident,
  deleteIncident,
} from '../Api';

const IncidentsContext = createContext(null);

export function IncidentsProvider({ children }) {
  const [incidents, setIncidents] = useState([]);
  const [selectedIncident, setSelectedIncident] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchIncidents = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getIncidents();
      setIncidents(res.data);
    } catch (err) {
      console.error('Ошибка загрузки списка:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  const selectIncident = useCallback(
    async (id) => {
      setLoading(true);
      const found = incidents.find((item) => String(item.id) === String(id));
      if (found) {
        setSelectedIncident(found);
        setLoading(false);
        return;
      }
      try {
        const res = await getIncident(id);
        setSelectedIncident(res.data);
      } catch (err) {
        console.error('Ошибка загрузки инцидента:', err);
        setSelectedIncident(null);
      } finally {
        setLoading(false);
      }
    },
    [incidents]
  );

  const createIncident = useCallback(async (data) => {
    try {
      const res = await addIncident(data);
      setIncidents((prev) => [...prev, res.data]);
      return res.data;
    } catch (err) {
      console.error('Ошибка создания:', err);
      throw err;
    }
  }, []);

  const editIncident = useCallback(async (id, data) => {
    try {
      const res = await updateIncident(id, data);
      setIncidents((prev) =>
        prev.map((item) => (String(item.id) === String(id) ? res.data : item))
      );
      setSelectedIncident((prev) =>
        prev && String(prev.id) === String(id) ? res.data : prev
      );
      return res.data;
    } catch (err) {
      console.error('Ошибка обновления:', err);
      throw err;
    }
  }, []);

  const removeIncident = useCallback(async (id) => {
    try {
      await deleteIncident(id);
      setIncidents((prev) => prev.filter((item) => String(item.id) !== String(id)));
      setSelectedIncident((prev) =>
        prev && String(prev.id) === String(id) ? null : prev
      );
    } catch (err) {
      console.error('Ошибка удаления:', err);
      throw err;
    }
  }, []);

  const value = {
    incidents,
    selectedIncident,
    loading,
    fetchIncidents,
    selectIncident,
    createIncident,
    editIncident,
    removeIncident,
  };

  return (
    <IncidentsContext.Provider value={value}>
      {children}
    </IncidentsContext.Provider>
  );
}

export function useIncidents() {
  const context = useContext(IncidentsContext);
  if (!context) {
    throw new Error('useIncidents must be used within IncidentsProvider');
  }
  return context;
}
