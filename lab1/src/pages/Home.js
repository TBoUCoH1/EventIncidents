import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useIncidents } from '../context/IncidentsContext';

function Home() {
  const { incidents, loading, fetchIncidents, removeIncident } = useIncidents();
  const navigate = useNavigate();
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchIncidents().catch((err) => {
      setError('Не удалось загрузить данные. Проверьте соединение с сервером.');
    });
  }, [fetchIncidents]);

  const handleDelete = (id) => {
    if (window.confirm('Вы уверены, что хотите удалить этот инцидент?')) {
      removeIncident(id).catch((err) => {
        setError('Не удалось удалить инцидент. Попробуйте снова.');
      });
    }
  };

  const formatDate = (isoString) => {
    if (!isoString) return { date: '', time: '' };
    const [datePart, timePart = ''] = isoString.split('T');
    const [year, month, day] = datePart.split('-');
    return { date: `${day}.${month}.${year}`, time: timePart.slice(0, 5) };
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

  if (loading && incidents.length === 0) {
    return (
      <div className="spinner">
        <div className="spinner-circle" />
        <div>Загрузка...</div>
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

      <header className="page-header">
        <h1>Инциденты безопасности на мероприятиях</h1>
        <button className="btn-primary" onClick={() => navigate('/add')}>Добавить инцидент</button>
      </header>

      <table>
        <thead>
          <tr>
            <th>Название мероприятия</th>
            <th>Тип мероприятия</th>
            <th>Тип инцидента</th>
            <th>Уровень угрозы</th>
            <th style={{ textAlign: 'center' }}>Дата</th>
            <th style={{ textAlign: 'center' }}>Статус</th>
            <th style={{ textAlign: 'center' }}>Действия</th>
          </tr>
        </thead>
        <tbody>
          {incidents.map((item) => (
            <tr key={item.id}>
              <td>
                <Link to={`/incident/${item.id}`}>{item.title}</Link>
              </td>
              <td>{item.type}</td>
              <td>{item.category}</td>
              <td>
                <span className={getThreatBadgeClass(item.level)}>
                  {item.level}
                </span>
              </td>
              <td style={{ textAlign: 'center' }}>
                {formatDate(item.date).date}<br />{formatDate(item.date).time}
              </td>
              <td style={{ textAlign: 'center' }}>{item.status}</td>
              <td style={{ textAlign: 'center' }}>
                <button className="btn-edit btn-table" onClick={() => navigate(`/edit/${item.id}`)}>Редактировать</button>{' '}
                <button className="btn-danger btn-table" onClick={() => handleDelete(item.id)}>Удалить</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Home;
