import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useIncidents } from '../context/IncidentsContext';

function Detail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { selectedIncident, loading, selectIncident } = useIncidents();
  const [error, setError] = useState(null);

  useEffect(() => {
    selectIncident(id).catch((err) => {
      setError('Не удалось загрузить инцидент. Проверьте соединение с сервером.');
    });
  }, [id, selectIncident]);

  const formatDate = (isoString) => {
    if (!isoString) return '';
    const [datePart, timePart = ''] = isoString.split('T');
    const [year, month, day] = datePart.split('-');
    return `${day}.${month}.${year} ${timePart.slice(0, 5)}`;
  };

  const getThreatBadgeClass = (level) => {
    switch (level) {
      case 'Низкий': return 'badge badge-low';
      case 'Средний': return 'badge badge-medium';
      case 'Высокий': return 'badge badge-high';
      case 'Критический': return 'badge badge-critical';
      default: return 'badge';
    }
  };

  if (loading) {
    return (
      <div className="spinner">
        <div className="spinner-circle" />
        <div>Загрузка...</div>
      </div>
    );
  }

  if (!selectedIncident) {
    return (
      <div>
        {error && (
          <div className="error-banner">
            {error}
            <button onClick={() => setError(null)}>×</button>
          </div>
        )}
        <p>Инцидент не найден.</p>
      </div>
    );
  }

  return (
    <div>
      {error && (
        <div className="error-banner">
          {error}
          <button onClick={() => setError(null)}>×</button>
        </div>
      )}

      <div className="card">
        <h1>{selectedIncident.title}</h1>

        <div className="card-row">
          <span className="card-label">Тип мероприятия:</span>{' '}
          <span className="card-value">{selectedIncident.type}</span>
        </div>
        <div className="card-row">
          <span className="card-label">Тип инцидента:</span>{' '}
          <span className="card-value">{selectedIncident.category}</span>
        </div>
        <div className="card-row">
          <span className="card-label">Уровень угрозы:</span>{' '}
          <span className={getThreatBadgeClass(selectedIncident.level)}>
            {selectedIncident.level}
          </span>
        </div>
        <div className="card-row">
          <span className="card-label">Дата инцидента:</span>{' '}
          <span className="card-value">{formatDate(selectedIncident.date)}</span>
        </div>
        <div className="card-row">
          <span className="card-label">Место на объекте:</span>{' '}
          <span className="card-value">{selectedIncident.location}</span>
        </div>
        <div className="card-row">
          <span className="card-label">Описание:</span>
          <p className="card-value">{selectedIncident.description}</p>
        </div>
        <div className="card-row">
          <span className="card-label">Статус:</span>{' '}
          <span className="card-value">{selectedIncident.status}</span>
        </div>
        <div className="card-row">
          <span className="card-label">Устранён:</span>{' '}
          <span className="card-value">{selectedIncident.resolved ? 'Да' : 'Нет'}</span>
        </div>

        <div style={{ marginTop: 24 }}>
          <button className="btn-primary" onClick={() => navigate(`/edit/${selectedIncident.id}`)}>Редактировать</button>{' '}
          <button className="btn-secondary" onClick={() => navigate('/')}>Назад</button>
        </div>
      </div>
    </div>
  );
}

export default Detail;
