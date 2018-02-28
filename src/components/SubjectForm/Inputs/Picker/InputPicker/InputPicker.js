import React from 'react';
import PropTypes from 'prop-types';
import '../../shared.css';
import '../Picker.css';
import './InputPicker.css';

const InputPicker = ({value, id, placeholder, valueArray, title, isMapped}) => {
    return(
        <div>
            <input
                type="text"
                value={value}
                data-toggle="modal"
                className="filter-input "
                data-target={"."+id}
                id={id}
                placeholder={placeholder}
                readOnly
            />
            <span
                className="glyphicon glyphicon-chevron-down filter-input-arrow"
                data-toggle="modal"
                data-target={"."+id}
            />
            <div
                className={"modal fade "+ id}
                id="modal" tabIndex="-1"
                role="dialog"
                aria-labelledby="mySmallModalLabel"
            >
                <div className="modal-dialog modal-sm" role="document">
                    <div className="modal-content">
                        <div className="modal-header">
                            <button
                                type="button"
                                className="close"
                                data-dismiss="modal"
                                aria-label="Close">
                                <span aria-hidden="true">&times;</span>
                            </button>
                            <h4 className="modal-title" id="gridSystemModalLabel"> {title} </h4>
                        </div>
                        <div className="modal-body">
                            <input
                                type="text"
                                value={value}
                                data-toggle="modal"
                                className="filter-input "
                                data-target={"."+id}
                                id={id}
                                placeholder={placeholder}
                            />
                            <div className="modal-list modal-list-university">
                                {
                                    valueArray.map((item, index) => {
                                        if (isMapped) {
                                            return (
                                                <a key={index}
                                                   className="modal-list-item"
                                                   data-dismiss="modal"
                                                   value="language">
                                                    {item.name}
                                                </a>
                                            );
                                        } else {
                                            return (
                                                <a key={index}
                                                   className="modal-list-item"
                                                   style={{paddingBottom: 10}}
                                                   data-dismiss="modal"
                                                   value="language">
                                                    {item}
                                                </a>
                                            );
                                        }
                                    })
                                }
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default InputPicker;