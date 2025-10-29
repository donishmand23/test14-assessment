import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import styles from './ItemDetail.styles';

const LoadingState = () => (
  <div style={styles.container}>
    <div style={styles.loading}>Loading item details...</div>
  </div>
);

const BackButton = ({ onClick }) => (
  <button 
    onClick={onClick} 
    style={styles.backButton}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = 'translateY(-1px)';
      e.currentTarget.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.boxShadow = 'none';
    }}
  >
    ← Back to Items
  </button>
);

const ItemCard = ({ item }) => (
  <div style={styles.card}>
    <h1 style={styles.title}>{item.name}</h1>
    
    <div style={styles.detail}>
      <span style={styles.label}>Category:</span>
      <span style={styles.value}>{item.category}</span>
    </div>
    
    <div style={styles.detail}>
      <span style={styles.label}>Product ID:</span>
      <span style={styles.value}>#{item.id}</span>
    </div>
    
    <div style={styles.price}>
      ${item.price.toLocaleString()}
    </div>
  </div>
);

function ItemDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    
    const fetchItem = async () => {
      try {
        const response = await fetch(`/api/items/${id}`);
        if (!response.ok) throw new Error('Item not found');
        
        const data = await response.json();
        if (mounted) {
          setItem(data);
          setLoading(false);
        }
      } catch (error) {
        if (mounted) navigate('/');
      }
    };

    fetchItem();

    return () => {
      mounted = false;
    };
  }, [id, navigate]);

  const handleBackClick = () => navigate('/');

  if (loading) {
    return <LoadingState />;
  }

  return (
    <div style={styles.container}>
      <BackButton onClick={handleBackClick} />
      <ItemCard item={item} />
    </div>
  );
}

export default ItemDetail;
