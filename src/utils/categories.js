import { 
  IoFastFood, IoAirplane, IoHome, IoCart, IoGameController, 
  IoMedkit, IoFlash, IoRefresh, IoCash, IoBriefcase, IoEllipsisHorizontal
} from 'react-icons/io5';

export const EXPENSE_CATEGORIES = [
  { value: 'food', label: 'Food', icon: IoFastFood, color: '#FF6B6B' },
  { value: 'travel', label: 'Travel', icon: IoAirplane, color: '#4ECDC4' },
  { value: 'rent', label: 'Rent', icon: IoHome, color: '#45B7D1' },
  { value: 'shopping', label: 'Shopping', icon: IoCart, color: '#96CEB4' },
  { value: 'entertainment', label: 'Entertainment', icon: IoGameController, color: '#FFEAA7' },
  { value: 'health', label: 'Health', icon: IoMedkit, color: '#DDA0DD' },
  { value: 'utilities', label: 'Utilities', icon: IoFlash, color: '#98D8C8' },
  { value: 'subscriptions', label: 'Subscriptions', icon: IoRefresh, color: '#F7DC6F' },
  { value: 'other', label: 'Other', icon: IoEllipsisHorizontal, color: '#AEB6BF' },
];

export const INCOME_CATEGORIES = [
  { value: 'salary', label: 'Salary', icon: IoBriefcase, color: '#2ECC71' },
  { value: 'freelance', label: 'Freelance', icon: IoCash, color: '#3498DB' },
  { value: 'investment', label: 'Investment', icon: IoCash, color: '#9B59B6' },
  { value: 'other', label: 'Other', icon: IoEllipsisHorizontal, color: '#AEB6BF' },
];

export const ALL_CATEGORIES = [...EXPENSE_CATEGORIES, ...INCOME_CATEGORIES];

export const getCategoryInfo = (categoryValue) => {
  return ALL_CATEGORIES.find(c => c.value === categoryValue) || ALL_CATEGORIES[ALL_CATEGORIES.length - 1];
};

export const SORT_OPTIONS = [
  { value: 'date-desc', label: 'Date (Newest)' },
  { value: 'date-asc', label: 'Date (Oldest)' },
  { value: 'amount-desc', label: 'Amount (High to Low)' },
  { value: 'amount-asc', label: 'Amount (Low to High)' },
  { value: 'category', label: 'Category (A-Z)' },
];
