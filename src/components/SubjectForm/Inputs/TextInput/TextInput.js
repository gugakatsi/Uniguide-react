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
                name="adgili"
                className="filter-input"
                value=""
                style={{width: '100%', marginBottom: 5}} />
        );
    }
}

TextInput.propTypes = {
    placeholder: PropTypes.string,
    id: PropTypes.string,
};

export default TextInput;