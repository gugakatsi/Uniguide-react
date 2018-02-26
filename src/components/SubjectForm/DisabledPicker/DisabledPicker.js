import React from "react";
import './DisabledPicker.css';

const DisabledPicker = ({title}) => <input type="text" placeholder={title} className="filter-input-filled" readOnly />;

export default DisabledPicker;