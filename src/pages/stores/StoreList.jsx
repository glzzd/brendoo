import React, { useState } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { usePageTitle } from '../../hooks/usePageTitle';
import { fakeStores } from '../../const/fakeData/stores';
import { Button } from '@/components/ui/button';
import { 
  Search, 
  Filter, 
  Eye, 
  Edit, 
  Trash2, 
  Plus,
  MapPin,
  Phone,
  Mail,
  Calendar,
  TrendingUp,
  Package
} from 'lucide-react';
import AddStoreModal from '../../components/AddStoreModal';

const StoreList = () => {
  const { t } = useLanguage();
  
  // Sayfa başlığını güncelle
  usePageTitle('storeList');
  
  const [stores, setStores] = useState(fakeStores);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Filtreleme fonksiyonu
  const filteredStores = stores.filter(store => {
    const matchesSearch = store.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         store.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         store.address.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = filterStatus === 'all' || store.status === filterStatus;
    const matchesCategory = filterCategory === 'all' || store.category === filterCategory;
    
    return matchesSearch && matchesStatus && matchesCategory;
  });

  // Benzersiz kategorileri al
  const categories = [...new Set(stores.map(store => store.category))];

  const getStatusBadge = (status) => {
    const baseClasses = "px-3 py-1 rounded-full text-xs font-medium";
    if (status === 'Aktif') {
      return `${baseClasses} bg-green-100 text-green-800`;
    } else {
      return `${baseClasses} bg-red-100 text-red-800`;
    }
  };

  const getStatusText = (status) => {
    if (status === 'Aktif') {
      return t('active') || 'Aktif';
    } else {
      return t('inactive') || 'Pasif';
    }
  };



  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {t('storeList')}
          </h1>
          <p className="text-gray-600 mt-1">
            {t('totalStores')} {filteredStores.length} 
          </p>
        </div>
        <Button 
          className="bg-[#0B4F88] hover:bg-[#0B4F88]/90 text-white"
          onClick={() => setIsAddModalOpen(true)}
        >
          <Plus className="w-4 h-4 mr-2" />
          {t('addStore') || 'Yeni Mağaza'}
        </Button>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-lg shadow-sm border">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder={t('searchStore') || 'Mağaza ara...'}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0B4F88] focus:border-transparent"
            />
          </div>

          {/* Status Filter */}
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0B4F88] focus:border-transparent appearance-none"
            >
              <option value="all">{t('allStatuses') || 'Tüm Durumlar'}</option>
              <option value="Aktif">{t('active') || 'Aktif'}</option>
              <option value="Pasif">{t('inactive') || 'Pasif'}</option>
            </select>
          </div>

          {/* Category Filter */}
          <div>
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0B4F88] focus:border-transparent appearance-none"
            >
              <option value="all">{t('allCategories') || 'Tüm Kategoriler'}</option>
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Store Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredStores.map(store => (
          <div key={store.id} className="bg-white rounded-lg shadow-sm border hover:shadow-md transition-shadow">
            <div className="p-6">
              {/* Header */}
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center space-x-3">
                  <img 
                    src={store.logo} 
                    alt={`${store.name} logo`}
                    className="w-12 h-12 rounded-lg object-cover border border-gray-200"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                  <div 
                    className="w-12 h-12 rounded-lg border border-gray-200 bg-gray-100 flex items-center justify-center text-gray-600 font-semibold text-lg"
                    style={{display: 'none'}}
                  >
                    {store.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">
                      {store.name}
                    </h3>
                    <span className={getStatusBadge(store.status)}>
                      {getStatusText(store.status)}
                    </span>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <Button size="sm" variant="outline" className="p-2">
                    <Eye className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="outline" className="p-2">
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="outline" className="p-2 text-red-600 hover:text-red-700">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Category */}
              <div className="mb-4">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                  {store.category}
                </span>
              </div>

              {/* Contact Info */}
              

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100">
                <div className="text-center">
                  <div className="flex items-center justify-center text-sm text-gray-500 mb-1">
                    <TrendingUp className="w-4 h-4 mr-1" />
                    {t('revenue')}
                  </div>
                  <div className="font-semibold text-gray-900">{store.revenue}</div>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center text-sm text-gray-500 mb-1">
                    <Package className="w-4 h-4 mr-1" />
                    {t('product')}
                  </div>
                  <div className="font-semibold text-gray-900">{store.products}</div>
                </div>
              </div>

              {/* Created Date */}
              <div className="mt-4 pt-4 border-t border-gray-100">
                <div className="flex items-center text-xs text-gray-500">
                  <Calendar className="w-3 h-3 mr-1" />
                  Oluşturulma: {new Date(store.createdDate).toLocaleDateString('tr-TR')}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredStores.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <Package className="w-16 h-16 mx-auto" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            {t('storeNotFound') || 'Mağaza bulunamadı'}
          </h3>
          <p className="text-gray-600">
            {t('noStoreFound') || 'Arama kriterlerinize uygun mağaza bulunmuyor.'}
          </p>
        </div>
      )}

      {/* Add Store Modal */}
      <AddStoreModal 
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSave={(newStore) => {
          setStores(prev => [newStore, ...prev]);
        }}
      />
    </div>
  );
};

export default StoreList;