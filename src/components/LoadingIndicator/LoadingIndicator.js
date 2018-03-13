import React from 'react';
import PropTypes from 'prop-types';
import './LoadingIndicator.css';

const LoadingIndicator = ({size}) => {
    return(
        <div
            className="donut"
            style={{
                height: size,
                width: size,
            }}
        />
    )
};

LoadingIndicator.defaultProps = {
    size: 60,
};

LoadingIndicator.propTypes = {
    baseColor: PropTypes.string,
    loadingColor: PropTypes.string,
    size: PropTypes.number,
    speed: PropTypes.number,
};

export default LoadingIndicator;