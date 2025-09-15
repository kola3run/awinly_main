import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom'; // Исправленный импорт
import { FiArrowLeft, FiCheck } from 'react-icons/fi';
import './CreateListing.css';

function CreateListing({ onClose }) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    price: '',
    location: '',
    propertyType: 'Apartment',
    dealType: 'buy',
    rentType: 'rent_long',
    description: '',
    area: '',
    rooms: '',
    bathrooms: '',
    utilitiesCost: '',
  });

  const propertyTypes = ['Apartment', 'House', 'Villa', 'Flat', 'Studio', 'Penthouse'];
  const dealTypes = ['buy', 'rent'];
  const rentTypes = ['rent_long', 'rent_short'];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('New listing created:', formData);
    alert(t('listingCreated'));
    navigate('/');
    if (onClose) onClose();
  };

  // Отладочный вывод для проверки рендера
  console.log('CreateListing component mounted');

  return (
    <div className="create-listing-overlay">
      <div className="create-listing-container">
        <div className="create-listing-header">
          <h2>{t('postAd')}</h2>
          <button className="create-listing-close" onClick={onClose || (() => navigate('/'))}>
            <FiArrowLeft />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="create-listing-form">
          <div className="form-section">
            <h3>{t('basicInfo')}</h3>
            <div className="form-group">
              <label>{t('title')}</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder={t('enterTitle')}
                required
              />
            </div>
            <div className="form-group">
              <label>{t('price')}</label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                placeholder={t('enterPrice')}
                required
              />
            </div>
            <div className="form-group">
              <label>{t('location')}</label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder={t('enterLocation')}
                required
              />
            </div>
            <div className="form-group">
              <label>{t('propertyType')}</label>
              <select name="propertyType" value={formData.propertyType} onChange={handleChange}>
                {propertyTypes.map(type => (
                  <option key={type} value={type}>{t(type)}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>{t('dealType')}</label>
              <select name="dealType" value={formData.dealType} onChange={handleChange}>
                {dealTypes.map(type => (
                  <option key={type} value={type}>{t(type)}</option>
                ))}
              </select>
            </div>
            {formData.dealType === 'rent' && (
              <div className="form-group">
                <label>{t('rentType')}</label>
                <select name="rentType" value={formData.rentType} onChange={handleChange}>
                  {rentTypes.map(type => (
                    <option key={type} value={type}>{t(type)}</option>
                  ))}
                </select>
              </div>
            )}
          </div>

          <div className="form-section">
            <h3>{t('details')}</h3>
            <div className="form-group">
              <label>{t('description')}</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder={t('enterDescription')}
              />
            </div>
            <div className="form-group">
              <label>{t('area')} (m²)</label>
              <input
                type="number"
                name="area"
                value={formData.area}
                onChange={handleChange}
                placeholder={t('enterArea')}
              />
            </div>
            <div className="form-group">
              <label>{t('rooms')}</label>
              <input
                type="number"
                name="rooms"
                value={formData.rooms}
                onChange={handleChange}
                placeholder={t('enterRooms')}
              />
            </div>
            <div className="form-group">
              <label>{t('bathrooms')}</label>
              <input
                type="number"
                name="bathrooms"
                value={formData.bathrooms}
                onChange={handleChange}
                placeholder={t('enterBathrooms')}
              />
            </div>
            <div className="form-group">
              <label>{t('utilitiesCost')}</label>
              <input
                type="text"
                name="utilitiesCost"
                value={formData.utilitiesCost}
                onChange={handleChange}
                placeholder={t('enterUtilitiesCost')}
              />
            </div>
          </div>

          <button type="submit" className="create-listing-submit">
            <FiCheck /> {t('submit')}
          </button>
        </form>
      </div>
    </div>
  );
}

export default CreateListing;