import { onAuthStateChanged } from 'firebase/auth';
import { arrayRemove, arrayUnion, doc, getDoc, updateDoc } from 'firebase/firestore';
import { useCallback, useEffect, useState } from 'react';
import { auth, db } from '../FirebaseConfig';

export function useFavorites() {
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [userId, setUserId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) setUserId(user.uid);
      else setUserId(null);
    });
    return unsubscribe;
  }, []);

  const fetchFavorites = useCallback(async () => {         // Fetch favorites from Firestore
    if (!userId) return;
    setLoading(true);
    try {
      const userDoc = await getDoc(doc(db, 'users', userId));
      if (userDoc.exists()) {
        setFavoriteIds(userDoc.data().favoriteKumbaras || []);
      } else {
        setFavoriteIds([]);
      }
    } catch (e) {
      console.error('Error fetching favorites:', e);
      setFavoriteIds([]);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    fetchFavorites();
  }, [fetchFavorites]);

  const toggleFavorite = async (kumbaraId: string) => {       // Add or remove from favorites
    if (!userId) return;
    const userRef = doc(db, 'users', userId);
    const isFav = favoriteIds.includes(kumbaraId);
    try {
      await updateDoc(userRef, {
        favoriteKumbaras: isFav ? arrayRemove(kumbaraId) : arrayUnion(kumbaraId),
      });
      setFavoriteIds((prev) =>
        isFav ? prev.filter((id) => id !== kumbaraId) : [...prev, kumbaraId]
      );
    } catch (e) {
      console.error('Error toggling favorite:', e);
    }
  };

  return { favoriteIds, toggleFavorite, loading, userId, fetchFavorites };
}
