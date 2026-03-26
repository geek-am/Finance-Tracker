import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { IoAddCircleOutline, IoDocumentTextOutline } from 'react-icons/io5';
import { useTransactions } from '../hooks/useTransactions';
import { useDebounce } from '../hooks/useDebounce';
import TransactionCard from '../components/TransactionCard';
import TransactionForm from '../components/TransactionForm';
import SearchBar from '../components/SearchBar';
import Filters from '../components/Filters';

const Transactions = () => {
  const {
    filteredTransactions,
    filters,
    updateFilter,
    resetFilters,
    updateTransaction,
    deleteTransaction,
  } = useTransactions();

  const [searchInput, setSearchInput] = useState(filters.search);
  const debouncedSearch = useDebounce(searchInput, 300);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);

  useEffect(() => {
    updateFilter('search', debouncedSearch);
  }, [debouncedSearch, updateFilter]);

  const handleEdit = (transaction) => {
    setEditingTransaction(transaction);
  };

  const handleEditSubmit = (data) => {
    updateTransaction(editingTransaction.id, data);
    setEditingTransaction(null);
  };

  const handleDelete = (id) => {
    setShowDeleteConfirm(id);
  };

  const confirmDelete = () => {
    deleteTransaction(showDeleteConfirm);
    setShowDeleteConfirm(null);
  };

  return (
    <div>
      <div className="page-header">
        <div className="page-header-row">
          <div>
            <h2>Transactions</h2>
            <p>{filteredTransactions.length} transaction{filteredTransactions.length !== 1 ? 's' : ''} found</p>
          </div>
          <Link to="/transactions/new" className="btn btn-primary">
            <IoAddCircleOutline /> Add New
          </Link>
        </div>
      </div>

      {/* Search + Filters */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 16, flexWrap: 'wrap' }}>
        <SearchBar value={searchInput} onChange={setSearchInput} />
      </div>
      <Filters filters={filters} updateFilter={updateFilter} resetFilters={resetFilters} />

      {/* Transaction List */}
      <AnimatePresence mode="popLayout">
        {filteredTransactions.length > 0 ? (
          <div className="transaction-list">
            {filteredTransactions.map((t, i) => (
              <TransactionCard
                key={t.id}
                transaction={t}
                index={i}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>
        ) : (
          <motion.div
            className="card empty-state"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="empty-state-icon"><IoDocumentTextOutline /></div>
            <h3>No transactions found</h3>
            <p>
              {filters.search || filters.category !== 'all' || filters.type !== 'all'
                ? 'Try adjusting your filters or search query'
                : 'Start by adding your first transaction'}
            </p>
            {!filters.search && filters.category === 'all' && (
              <Link to="/transactions/new" className="btn btn-primary" style={{ marginTop: 20 }}>
                <IoAddCircleOutline /> Add Transaction
              </Link>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Edit Modal */}
      {editingTransaction && (
        <TransactionForm
          isModal={true}
          initialData={editingTransaction}
          onSubmit={handleEditSubmit}
          onCancel={() => setEditingTransaction(null)}
        />
      )}

      {/* Delete Confirm Modal */}
      <AnimatePresence>
        {showDeleteConfirm && (
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowDeleteConfirm(null)}
          >
            <motion.div
              className="modal-content"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={e => e.stopPropagation()}
              style={{ maxWidth: 400, textAlign: 'center' }}
            >
              <h3 style={{ marginBottom: 12 }}>Delete Transaction?</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: 14, marginBottom: 24 }}>
                This action cannot be undone. The transaction will be permanently removed.
              </p>
              <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
                <button className="btn btn-secondary" onClick={() => setShowDeleteConfirm(null)}>
                  Cancel
                </button>
                <button className="btn btn-danger" onClick={confirmDelete}>
                  Delete
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Transactions;
