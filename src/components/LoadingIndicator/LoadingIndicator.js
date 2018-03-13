import React from 'react';
import PropTypes from 'prop-types';
import './LoadingIndicator.css';

const LoadingIndicator = () => {
    return(
        <div className="donut"/>
    )
};

LoadingIndicator.defaultProps = {

};

LoadingIndicator.propTypes = {
    baseColor: PropTypes.string,
    loadingColor: PropTypes.string,
    size: PropTypes.number,
    speed: PropTypes.number,
};

export default LoadingIndicator;