import React from 'react';
import styles from './FacultyDetails.css';

const DetailItem = ({title, subtitle, margin}) => {
    return(
        <div style={{
            marginBottom: margin,
        }}>
            <p className={styles.search_faculty_field}>{title}</p>
            <p className={styles.search_faculty_title} id="kvalifikacia">{subtitle}</p>
        </div>
    );
};

DetailItem.defaultProps = {
    margin: 40,
};

export default DetailItem;