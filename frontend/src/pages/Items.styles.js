const styles = {
  container: {
    padding: '32px',
    maxWidth: '1200px',
    margin: '0 auto',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
  },
  searchForm: {
    marginBottom: '24px',
    display: 'flex',
    gap: '12px'
  },
  searchInput: {
    padding: '12px 16px',
    width: '400px',
    fontSize: '16px',
    border: '2px solid #e0e0e0',
    borderRadius: '8px',
    outline: 'none',
    transition: 'border-color 0.2s'
  },
  searchButton: {
    padding: '12px 24px',
    fontSize: '16px',
    backgroundColor: '#2563eb',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: '600',
    transition: 'background-color 0.2s'
  },
  infoBar: {
    marginBottom: '16px',
    fontSize: '14px',
    color: '#6b7280',
    fontWeight: '500'
  },
  listContainer: {
    border: '1px solid #e5e7eb',
    borderRadius: '12px',
    overflow: 'hidden',
    marginBottom: '24px',
    backgroundColor: '#ffffff'
  },
  itemLink: {
    padding: '16px 20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    textDecoration: 'none',
    color: '#111827',
    borderBottom: '1px solid #f3f4f6',
    transition: 'background-color 0.2s'
  },
  itemName: {
    fontSize: '16px',
    fontWeight: '500',
    color: '#111827'
  },
  itemPrice: {
    fontSize: '16px',
    fontWeight: '600',
    color: '#2563eb'
  },
  pagination: {
    display: 'flex',
    gap: '12px',
    alignItems: 'center',
    justifyContent: 'center'
  },
  paginationButton: {
    padding: '10px 20px',
    fontSize: '14px',
    backgroundColor: '#f3f4f6',
    color: '#374151',
    border: '1px solid #e5e7eb',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: '600',
    transition: 'all 0.2s'
  },
  loadingContainer: {
    padding: '40px',
    textAlign: 'center'
  },
  loadingSkeleton: {
    animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite'
  },
  emptyState: {
    textAlign: 'center',
    padding: '60px 20px',
    color: '#6b7280'
  }
};

export default styles;

