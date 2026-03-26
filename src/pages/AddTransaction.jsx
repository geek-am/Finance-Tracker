import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useFinanceContext } from '../context/FinanceContext';
import TransactionForm from '../components/TransactionForm';

const AddTransaction = () => {
  const { addTransaction } = useFinanceContext();
  const navigate = useNavigate();

  const handleSubmit = (data) => {
    addTransaction(data);
    navigate('/transactions');
  };

  return (
    <div>
      <div className="page-header">
        <h2>Add Transaction</h2>
        <p>Record a new income or expense</p>
      </div>

      <motion.div
        className="card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        style={{ maxWidth: 640 }}
      >
        <TransactionForm
          onSubmit={handleSubmit}
          onCancel={() => navigate('/transactions')}
        />
      </motion.div>
    </div>
  );
};

export default AddTransaction;
