import { useState, useEffect } from 'react';
import { getImage, saveImage as dbSave, removeImage as dbRemove } from '../lib/db';

export function useImage(id, defaultUrl = null) {
  const [imageUrl, setImageUrl] = useState(defaultUrl);
  const [loading,  setLoading]  = useState(true);

  useEffect(() => {
    setLoading(true);
    getImage(id).then(url => {
      setImageUrl(url ?? defaultUrl);
      setLoading(false);
    });
  }, [id, defaultUrl]);

  const saveImage = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = async (e) => {
        const dataUrl = e.target.result;
        await dbSave(id, dataUrl);
        setImageUrl(dataUrl);
        resolve(dataUrl);
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });

  const removeImage = async () => {
    await dbRemove(id);
    setImageUrl(defaultUrl);
  };

  return { imageUrl, saveImage, removeImage, loading };
}
