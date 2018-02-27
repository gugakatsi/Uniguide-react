import React, { Component } from 'react';
import PropTypes from 'prop-types';
import './TextInput.css';
import '../shared.css';

class TextInput extends Component {
    render() {
        return(
            <input
                type="number"
                placeholder={this.props.placeholder}
                name={this.props.id}
                className="filter-input"
                onChange={this.props.onChange}
                value={this.props.value}
                style={{width: '100%', marginBottom: 5}} />
        );
    }
}

TextInput.propTypes = {
    placeholder: PropTypes.string,
    onChange: PropTypes.func,
    id: PropTypes.string,
    value: PropTypes.number,
};

export default TextInput;