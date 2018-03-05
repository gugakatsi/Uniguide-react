import React from 'react';
import './SubjectInfoItem.css';

const SubjectInfoItem = ({title, subtitle}) => {
    return(
        <div>
            <p className="priority-details-info-title">{title}</p>
            <p className="priority-details-info-value" id="Koeficienti">{subtitle}</p>
        </div>
    )
};

export default SubjectInfoItem;