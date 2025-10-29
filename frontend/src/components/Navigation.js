import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Navigation.styles';

function Navigation() {
  return (
    <nav style={styles.nav}>
      <Link 
        to="/" 
        style={styles.link}
        onMouseEnter={(e) => e.currentTarget.style.color = '#1d4ed8'}
        onMouseLeave={(e) => e.currentTarget.style.color = '#2563eb'}
      >
        🏪 Items Store
      </Link>
    </nav>
  );
}

export default Navigation;

