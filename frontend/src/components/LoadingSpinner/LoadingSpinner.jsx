import './LoadingSpinner.css';

const LoadingSpinner = ({ size = 'md', text = '' }) => (
  <div className={`spinner-wrapper spinner-${size}`}>
    <div className="spinner"></div>
    {text && <p className="spinner-text">{text}</p>}
  </div>
);

export const PageLoader = () => (
  <div className="page-loader">
    <div className="spinner spinner-lg"></div>
    <p>Loading SafeHer...</p>
  </div>
);

export default LoadingSpinner;
