import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useIncidents } from '../context/IncidentsContext';

const emptyIncident = {
  title: '',
  type: 'Внутреннее',
  category: '',
  level: 'Низкий',
  date: '',
  location: '',
  description: '',
  status: 'Зарегистрирован',
};

function Form() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);
  const { selectedIncident, selectIncident, createIncident, editIncident } = useIncidents();
  const [formData, setFormData] = useState(emptyIncident);
  const [errors, setErrors] = useState({});
  const [error, setError] = useState(null);

  useEffect(() => {
    if (isEdit) {
      selectIncident(id).catch((err) => {
        setError('Не удалось загрузить данные для редактирования.');
      });
    }
  }, [id, isEdit, selectIncident]);

  useEffect(() => {
    if (isEdit && selectedIncident) {
      setFormData(selectedIncident);
    }
  }, [isEdit, selectedIncident]);

  const validate = () => {
    const newErrors = {};
    if (!formData.title.trim()) {
      newErrors.title = 'Название мероприятия обязательно';
    }
    if (!formData.category.trim()) {
      newErrors.category = 'Тип инцидента обязателен';
    }
    if (!formData.date) {
      newErrors.date = 'Дата обязательна';
    }
    if (!formData.location.trim()) {
      newErrors.location = 'Место на объекте обязательно';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError(null);
    if (!validate()) {
      return;
    }
    const request = isEdit ? editIncident(id, formData) : createIncident(formData);
    request
      .then(() => {
        navigate('/');
      })
      .catch((err) => {
        setError('Не удалось сохранить инцидент. Проверьте соединение с сервером.');
      });
  };

  if (isEdit && !selectedIncident && !error) {
    return (
      <div className="spinner">
        <div className="spinner-circle" />
        <div>Загрузка...</div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 600, margin: '0 auto' }}>
      {error && (
        <div className="error-banner">
          {error}
          <button onClick={() => setError(null)}>×</button>
        </div>
      )}

      <h1>{isEdit ? 'Редактировать инцидент' : 'Добавить инцидент'}</h1>

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label>Название мероприятия:</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            className={`form-control ${errors.title ? 'error' : ''}`}
          />
          {errors.title && <span className="error-text">{errors.title}</span>}
        </div>

        <div className="form-group">
          <label>Тип мероприятия:</label>
          <select name="type" value={formData.type} onChange={handleChange} className="form-control">
            <option>Внутреннее</option>
            <option>Внешнее</option>
            <option>Публичное</option>
            <option>Корпоративное</option>
          </select>
        </div>

        <div className="form-group">
          <label>Тип инцидента:</label>
          <input
            type="text"
            name="category"
            value={formData.category}
            onChange={handleChange}
            className={`form-control ${errors.category ? 'error' : ''}`}
          />
          {errors.category && <span className="error-text">{errors.category}</span>}
        </div>

        <div className="form-group">
          <label>Уровень угрозы:</label>
          <select name="level" value={formData.level} onChange={handleChange} className="form-control">
            <option>Низкий</option>
            <option>Средний</option>
            <option>Высокий</option>
            <option>Критический</option>
          </select>
        </div>

        <div className="form-group">
          <label>Дата инцидента:</label>
          <input
            type="datetime-local"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className={`form-control ${errors.date ? 'error' : ''}`}
          />
          {errors.date && <span className="error-text">{errors.date}</span>}
        </div>

        <div className="form-group">
          <label>Место на объекте:</label>
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            className={`form-control ${errors.location ? 'error' : ''}`}
          />
          {errors.location && <span className="error-text">{errors.location}</span>}
        </div>

        <div className="form-group">
          <label>Описание:</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows={4}
            className="form-control"
          />
        </div>

        <div className="form-group">
          <label>Статус:</label>
          <select name="status" value={formData.status} onChange={handleChange} className="form-control">
            <option>Зарегистрирован</option>
            <option>В работе</option>
            <option>Закрыт</option>
          </select>
        </div>

        <div>
          <button type="submit" className="btn-primary">{isEdit ? 'Сохранить' : 'Добавить'}</button>{' '}
          <button type="button" className="btn-secondary" onClick={() => navigate('/')}>Отмена</button>
        </div>
      </form>
    </div>
  );
}

export default Form;
