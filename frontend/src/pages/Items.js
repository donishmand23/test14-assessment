import React, { useEffect, useState, useCallback } from 'react';
import { useData } from '../state/DataContext';
import { Link } from 'react-router-dom';
import { FixedSizeList as List } from 'react-window';
import styles from './Items.styles';

const ITEM_HEIGHT = 60;
const LIST_HEIGHT = 600;
const ITEMS_PER_PAGE = 20;

const ItemRow = ({ index, style, items }) => {
  const item = items[index];
  if (!item) return null;
  
  return (
    <Link 
      to={`/items/${item.id}`} 
      style={{ ...style, ...styles.itemLink }}
      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f9fafb'}
      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
    >
      <span style={styles.itemName}>{item.name}</span>
      <span style={styles.itemPrice}>${item.price.toLocaleString()}</span>
    </Link>
  );
};

const SkeletonLoader = () => (
  <div style={styles.container}>
    <div style={{ ...styles.searchForm, opacity: 0.5 }}>
      <div style={{ ...styles.searchInput, backgroundColor: '#e5e7eb' }}></div>
      <div style={{ ...styles.searchButton, backgroundColor: '#e5e7eb' }}></div>
    </div>
    <div style={styles.loadingContainer}>
      <div style={{ fontSize: '18px', color: '#6b7280', marginBottom: '12px' }}>
        Loading items...
      </div>
      <div style={{ fontSize: '14px', color: '#9ca3af' }}>
        Please wait while we fetch the data
      </div>
    </div>
  </div>
);

const EmptyState = ({ searchTerm }) => {
  const message = searchTerm 
    ? `No results for "${searchTerm}". Try a different search term.` 
    : 'No items available.';

  return (
    <div style={styles.emptyState}>
      <div style={{ fontSize: '48px', marginBottom: '16px' }}>🔍</div>
      <h2 style={{ fontSize: '24px', marginBottom: '8px', color: '#374151' }}>
        No items found
      </h2>
      <p style={{ fontSize: '16px' }}>{message}</p>
    </div>
  );
};

const SearchBar = ({ search, searchTerm, loading, onSearchChange, onSearchSubmit, onClearSearch }) => (
  <form onSubmit={onSearchSubmit} style={styles.searchForm}>
    <input
      type="text"
      value={search}
      onChange={onSearchChange}
      placeholder="Search items..."
      style={styles.searchInput}
      aria-label="Search items"
    />
    <button 
      type="submit" 
      style={styles.searchButton}
      disabled={loading}
      aria-label="Search"
    >
      {loading ? 'Searching...' : 'Search'}
    </button>
    {searchTerm && (
      <button
        type="button"
        onClick={onClearSearch}
        style={{ ...styles.paginationButton, backgroundColor: '#fee2e2', color: '#991b1b', border: '1px solid #fecaca' }}
        aria-label="Clear search"
      >
        Clear
      </button>
    )}
  </form>
);

const Pagination = ({ page, totalPages, loading, onPrevPage, onNextPage }) => (
  <nav style={styles.pagination} aria-label="Pagination">
    <button 
      onClick={onPrevPage} 
      disabled={page === 0 || loading}
      style={styles.paginationButton}
      aria-label="Previous page"
    >
      ← Previous
    </button>
    <span style={{ fontSize: '14px', fontWeight: '600', color: '#374151' }}>
      Page {page + 1} of {totalPages || 1}
    </span>
    <button 
      onClick={onNextPage} 
      disabled={page >= totalPages - 1 || loading}
      style={styles.paginationButton}
      aria-label="Next page"
    >
      Next →
    </button>
  </nav>
);

function Items() {
  const { items, loading, total, fetchItems, updateItems } = useData();
  const [page, setPage] = useState(0);
  const [search, setSearch] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    let abortController = null;

    const loadData = async () => {
      try {
        const result = await fetchItems({
          limit: ITEMS_PER_PAGE,
          offset: page * ITEMS_PER_PAGE,
          q: searchTerm
        });
        
        if (result?.abortController) {
          abortController = result.abortController;
          updateItems(result.items, result.total);
        }
      } catch (err) {
        if (err.name !== 'AbortError') {
          console.error('Failed to fetch items:', err);
        }
      }
    };

    loadData();

    return () => {
      abortController?.abort();
    };
  }, [page, searchTerm, fetchItems, updateItems]);

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setSearchTerm(search);
    setPage(0);
  };

  const handleClearSearch = () => {
    setSearch('');
    setSearchTerm('');
    setPage(0);
  };

  const handlePrevPage = () => {
    setPage(prev => Math.max(0, prev - 1));
  };

  const handleNextPage = () => {
    const maxPage = Math.ceil(total / ITEMS_PER_PAGE) - 1;
    setPage(prev => Math.min(maxPage, prev + 1));
  };

  const renderRow = useCallback(
    (props) => <ItemRow {...props} items={items} />,
    [items]
  );

  if (loading && items.length === 0) {
    return <SkeletonLoader />;
  }

  const totalPages = Math.ceil(total / ITEMS_PER_PAGE);
  const currentSearch = searchTerm ? `for "${searchTerm}"` : '';
  const showingStart = page * ITEMS_PER_PAGE + 1;
  const showingEnd = Math.min((page + 1) * ITEMS_PER_PAGE, total);

  return (
    <div style={styles.container}>
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        input:focus {
          border-color: #2563eb !important;
        }
        button:hover:not(:disabled) {
          transform: translateY(-1px);
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }
        button:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
      `}</style>

      <SearchBar
        search={search}
        searchTerm={searchTerm}
        loading={loading}
        onSearchChange={handleSearchChange}
        onSearchSubmit={handleSearchSubmit}
        onClearSearch={handleClearSearch}
      />

      {items.length === 0 ? (
        <EmptyState searchTerm={searchTerm} />
      ) : (
        <>
          <div style={styles.infoBar} role="status" aria-live="polite">
            Showing {showingStart} - {showingEnd} of {total} items {currentSearch}
          </div>
          
          <div style={styles.listContainer}>
            <List
              height={Math.min(LIST_HEIGHT, items.length * ITEM_HEIGHT)}
              itemCount={items.length}
              itemSize={ITEM_HEIGHT}
              width="100%"
            >
              {renderRow}
            </List>
          </div>

          <Pagination
            page={page}
            totalPages={totalPages}
            loading={loading}
            onPrevPage={handlePrevPage}
            onNextPage={handleNextPage}
          />
        </>
      )}
    </div>
  );
}

export default Items;
