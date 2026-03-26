import { format, parseISO } from 'date-fns';
import { motion } from 'framer-motion';
import { IoCreateOutline, IoTrashOutline } from 'react-icons/io5';
import { getCategoryInfo } from '../utils/categories';
import { formatCurrency } from '../utils/currencyFormatter';

const TransactionCard = ({ transaction, onEdit, onDelete, index = 0 }) => {
  const categoryInfo = getCategoryInfo(transaction.category);
  const CategoryIcon = categoryInfo.icon;
  const isIncome = transaction.type === 'income';

  return (
    <motion.div
      className={`transaction-card ${transaction.recurring ? 'recurring' : ''}`}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      layout
    >
      <div
        className="transaction-card-icon"
        style={{ background: `${categoryInfo.color}18`, color: categoryInfo.color }}
      >
        <CategoryIcon />
      </div>

      <div className="transaction-card-info">
        <div className="transaction-card-title">
          {transaction.title}
          {transaction.recurring && (
            <span className="recurring-badge">Recurring</span>
          )}
        </div>
        <div className="transaction-card-meta">
          <span className="transaction-card-category">{categoryInfo.label}</span>
          <span className="transaction-card-date">
            {format(parseISO(transaction.date), 'dd MMM yyyy')}
          </span>
        </div>
      </div>

      <div className={`transaction-card-amount ${isIncome ? 'income' : 'expense'}`}>
        {isIncome ? '+' : '-'}{formatCurrency(transaction.amount)}
      </div>

      <div className="transaction-card-actions">
        {onEdit && (
          <button
            className="btn btn-ghost btn-icon"
            onClick={(e) => { e.stopPropagation(); onEdit(transaction); }}
            title="Edit"
          >
            <IoCreateOutline />
          </button>
        )}
        {onDelete && (
          <button
            className="btn btn-ghost btn-icon"
            onClick={(e) => { e.stopPropagation(); onDelete(transaction.id); }}
            title="Delete"
            style={{ color: 'var(--danger)' }}
          >
            <IoTrashOutline />
          </button>
        )}
      </div>
    </motion.div>
  );
};

export default TransactionCard;
