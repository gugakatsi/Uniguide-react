import React from "react";
import './DisabledPicker.css';
import '../shared.css';

const DisabledPicker = ({title}) => <input type="text" placeholder={title} className="filter-input-filled" readOnly />;

export default DisabledPicker;