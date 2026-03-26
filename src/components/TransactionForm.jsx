import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { motion, AnimatePresence } from 'framer-motion';
import { IoCloseOutline } from 'react-icons/io5';
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '../utils/categories';

const schema = yup.object({
  title: yup.string().required('Title is required').min(2, 'Title must be at least 2 characters'),
  amount: yup.number()
    .typeError('Amount must be a number')
    .required('Amount is required')
    .positive('Amount must be positive'),
  category: yup.string().required('Category is required'),
  type: yup.string().oneOf(['income', 'expense']).required('Type is required'),
  date: yup.string().required('Date is required'),
  notes: yup.string(),
  recurring: yup.boolean(),
}).required();

const TransactionForm = ({ onSubmit, onCancel, initialData = null, isModal = false }) => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: initialData || {
      title: '',
      amount: '',
      category: '',
      type: 'expense',
      date: new Date().toISOString().split('T')[0],
      notes: '',
      recurring: false,
    },
  });

  const transactionType = watch('type');
  const categories = transactionType === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  const handleFormSubmit = (data) => {
    onSubmit({
      ...data,
      amount: Number(data.amount),
    });
    if (!initialData) reset();
  };

  const formContent = (
    <form onSubmit={handleSubmit(handleFormSubmit)} id="transaction-form">
      {/* Type Toggle */}
      <div className="form-group">
        <label className="form-label">Transaction Type</label>
        <div className="tab-buttons" style={{ maxWidth: 300 }}>
          <label className={`tab-btn ${transactionType === 'expense' ? 'active' : ''}`} style={{ cursor: 'pointer' }}>
            <input type="radio" value="expense" {...register('type')} style={{ display: 'none' }} />
            Expense
          </label>
          <label className={`tab-btn ${transactionType === 'income' ? 'active' : ''}`} style={{ cursor: 'pointer' }}>
            <input type="radio" value="income" {...register('type')} style={{ display: 'none' }} />
            Income
          </label>
        </div>
      </div>

      {/* Title and Amount */}
      <div className="form-row">
        <div className="form-group">
          <label className="form-label">Title *</label>
          <input className="form-input" placeholder="e.g. Grocery Shopping" {...register('title')} />
          {errors.title && <div className="form-error">{errors.title.message}</div>}
        </div>
        <div className="form-group">
          <label className="form-label">Amount (₹) *</label>
          <input className="form-input" type="number" step="0.01" placeholder="0.00" {...register('amount')} />
          {errors.amount && <div className="form-error">{errors.amount.message}</div>}
        </div>
      </div>

      {/* Category and Date */}
      <div className="form-row">
        <div className="form-group">
          <label className="form-label">Category *</label>
          <select className="form-select" {...register('category')}>
            <option value="">Select category</option>
            {categories.map(cat => (
              <option key={cat.value} value={cat.value}>{cat.label}</option>
            ))}
          </select>
          {errors.category && <div className="form-error">{errors.category.message}</div>}
        </div>
        <div className="form-group">
          <label className="form-label">Date *</label>
          <input className="form-input" type="date" {...register('date')} />
          {errors.date && <div className="form-error">{errors.date.message}</div>}
        </div>
      </div>

      {/* Notes */}
      <div className="form-group">
        <label className="form-label">Notes</label>
        <textarea className="form-textarea" placeholder="Add any notes..." rows={3} {...register('notes')} />
      </div>

      {/* Recurring */}
      <div className="form-group">
        <label className="form-checkbox-wrapper">
          <input type="checkbox" className="form-checkbox" {...register('recurring')} />
          <span style={{ fontSize: 14, fontWeight: 500 }}>This is a recurring transaction</span>
        </label>
        <div className="form-hint">Recurring transactions will be highlighted in your list</div>
      </div>

      {/* Actions */}
      {!isModal && (
        <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
          <button type="submit" className="btn btn-primary btn-lg" disabled={isSubmitting}>
            {initialData ? 'Update Transaction' : 'Add Transaction'}
          </button>
          {onCancel && (
            <button type="button" className="btn btn-secondary btn-lg" onClick={onCancel}>
              Cancel
            </button>
          )}
        </div>
      )}
    </form>
  );

  if (isModal) {
    return (
      <AnimatePresence>
        <motion.div
          className="modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onCancel}
        >
          <motion.div
            className="modal-content"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            onClick={e => e.stopPropagation()}
          >
            <div className="modal-header">
              <h3>{initialData ? 'Edit Transaction' : 'Add Transaction'}</h3>
              <button className="btn btn-ghost btn-icon" onClick={onCancel}>
                <IoCloseOutline size={20} />
              </button>
            </div>
            {formContent}
            <div className="modal-actions">
              <button type="button" className="btn btn-secondary" onClick={onCancel}>Cancel</button>
              <button type="submit" form="transaction-form" className="btn btn-primary" disabled={isSubmitting}>
                {initialData ? 'Update' : 'Add Transaction'}
              </button>
            </div>
          </motion.div>
        </motion.div>
      </AnimatePresence>
    );
  }

  return formContent;
};

export default TransactionForm;
