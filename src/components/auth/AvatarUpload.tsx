"use client";

import { useState, useRef } from "react";
import Image from "next/image";

interface AvatarUploadProps {
  onAvatarChange: (base64: string | null) => void;
  currentAvatar?: string;
}

export default function AvatarUpload({
  onAvatarChange,
  currentAvatar,
}: AvatarUploadProps) {
  const [preview, setPreview] = useState<string | null>(currentAvatar || null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) {
      setPreview(null);
      onAvatarChange(null);
      return;
    }

    // Проверка типа файла
    if (!file.type.startsWith("image/")) {
      alert("Пожалуйста, выберите изображение");
      return;
    }

    // Проверка размера файла (максимум 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert("Размер файла не должен превышать 5MB");
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const base64 = event.target?.result as string;
      setPreview(base64);
      // Убираем префикс data:image/...;base64, для отправки на сервер
      const base64Data = base64.split(",")[1];
      onAvatarChange(base64Data);
    };
    reader.readAsDataURL(file);
  };

  const handleRemove = () => {
    setPreview(null);
    onAvatarChange(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="avatar-upload">
      <div className="avatar-upload__preview">
        {preview ? (
          <div className="avatar-preview">
            <Image
              src={preview}
              alt="Предпросмотр аватара"
              width={80}
              height={80}
              className="avatar-image"
            />
            <button
              type="button"
              onClick={handleRemove}
              className="avatar-remove"
              title="Удалить фото"
            >
              ×
            </button>
          </div>
        ) : (
          <div className="avatar-placeholder">
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
              <circle cx="20" cy="20" r="20" fill="#f3f4f6" />
              <circle cx="20" cy="16" r="6" fill="#9ca3af" />
              <path d="M10 34c0-6 4-10 10-10s10 4 10 10" fill="#9ca3af" />
            </svg>
          </div>
        )}
      </div>

      <div className="avatar-upload__controls">
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="avatar-input"
          id="avatar-input"
        />
        <label htmlFor="avatar-input" className="btn btn--outline btn--sm">
          {preview ? "Изменить фото" : "Добавить фото"}
        </label>
        <p className="avatar-hint">Необязательно. Максимум 5MB</p>
      </div>
    </div>
  );
}
