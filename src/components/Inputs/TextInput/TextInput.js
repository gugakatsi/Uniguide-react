import React from 'react';
import PropTypes from 'prop-types';
import './TextInput.css';
import '../shared.css';

const TextInput = ({type, placeholder, id, onChange, value, color}) => {
    return(
        <input
            type={type}
            placeholder={placeholder}
            name={id}
            className="filter-input"
            onChange={onChange}
            value={value}
            style={{
                width: '100%',
                marginBottom: 5,
                borderBottom: 2,
                borderBottomColor: color,
                borderBottomStyle: 'solid',
            }}
        />
    );
};

TextInput.defaultProps = {
    color: '#e1e1e1'
};

TextInput.propTypes = {
    color: PropTypes.string,
    placeholder: PropTypes.string,
    onChange: PropTypes.func,
    id: PropTypes.string,
    type: PropTypes.string,
    value: PropTypes.number,
};

export default TextInput;