"use client";

import { useState, useEffect } from "react";
import { apiService } from "@/lib/api";

interface Category {
  id: number;
  min_age: number;
  name: string;
}

interface TeachersFilterProps {
  onFilterChange: (filters: { category: string; search: string }) => void;
}

export default function TeachersFilter({
  onFilterChange,
}: TeachersFilterProps) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const categoriesData = await apiService.getCategories();
        setCategories(categoriesData);
      } catch (error) {
        console.error("Ошибка загрузки категорий:", error);
      } finally {
        setLoading(false);
      }
    };

    loadCategories();
  }, []);

  useEffect(() => {
    onFilterChange({
      category: selectedCategory,
      search: searchQuery,
    });
  }, [selectedCategory, searchQuery, onFilterChange]);

  const handleCategoryChange = (categoryId: string) => {
    setSelectedCategory(categoryId);
  };

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
  };

  if (loading) {
    return (
      <div className="teachers-filter">
        <div className="filter-loading">Загрузка фильтров...</div>
      </div>
    );
  }

  return (
    <div className="teachers-filter">
      <div className="filter-group">
        <label htmlFor="search" className="filter-label">
          Поиск преподавателя
        </label>
        <input
          id="search"
          type="text"
          placeholder="Введите имя или предмет..."
          value={searchQuery}
          onChange={(e) => handleSearchChange(e.target.value)}
          className="filter-input"
        />
      </div>

      <div className="filter-group">
        <label htmlFor="category" className="filter-label">
          Категория
        </label>
        <select
          id="category"
          value={selectedCategory}
          onChange={(e) => handleCategoryChange(e.target.value)}
          className="filter-select"
        >
          <option value="">Все категории</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id.toString()}>
              {category.name}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-actions">
        <button
          onClick={() => {
            setSelectedCategory("");
            setSearchQuery("");
          }}
          className="btn btn--outline"
        >
          Сбросить фильтры
        </button>
      </div>
    </div>
  );
}
