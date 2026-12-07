import React from 'react';
import { Clock, Eye, CheckCircle2, XCircle, Award } from 'lucide-react';

export const StatusBadge = ({ status }) => {
  const getBadgeConfig = () => {
    switch (status) {
      case 'Pending':
        return {
          icon: <Clock size={14} />,
          className: 'status-pending',
          label: 'Pending Review',
        };
      case 'Reviewed':
        return {
          icon: <Eye size={14} />,
          className: 'status-reviewed',
          label: 'Reviewed',
        };
      case 'Shortlisted':
        return {
          icon: <CheckCircle2 size={14} />,
          className: 'status-shortlisted',
          label: 'Shortlisted',
        };
      case 'Accepted':
        return {
          icon: <Award size={14} />,
          className: 'status-accepted',
          label: 'Offer Extended',
        };
      case 'Rejected':
        return {
          icon: <XCircle size={14} />,
          className: 'status-rejected',
          label: 'Not Selected',
        };
      default:
        return {
          icon: <Clock size={14} />,
          className: 'status-pending',
          label: status || 'Pending',
        };
    }
  };

  const config = getBadgeConfig();

  return (
    <span className={`status-pill ${config.className}`}>
      {config.icon}
      {config.label}
    </span>
  );
};

export default StatusBadge;
