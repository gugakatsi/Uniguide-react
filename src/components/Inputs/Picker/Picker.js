import React, { Component } from 'react';
import './Picker.css';
import '../shared.css';
import PropTypes from 'prop-types';
import LoadingIndicator from "../../LoadingIndicator/LoadingIndicator";

class Picker extends Component {

    onItemClick = (value) => {
        this.props.onChange(this.props.id, value);
    };

    render() {
        return(
            <div>
                <input
                    type="text"
                    value={this.props.value}
                    data-toggle="modal"
                    className="filter-input"
                    data-target={"."+this.props.id}
                    id={this.props.id}
                    placeholder={this.props.placeholder}
                    readOnly
                />
                <span
                    className="glyphicon glyphicon-chevron-down filter-input-arrow"
                    data-toggle="modal"
                    data-target={"."+this.props.id}
                />
                <div
                    className={"modal fade "+ this.props.id}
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
                                <h4 className="modal-title" id="gridSystemModalLabel"> {this.props.title} </h4>
                            </div>
                            <div className="modal-body">
                                <div className="modal-list">
                                    {
                                        this.props.valueArray.length === 0
                                            ?
                                            <LoadingIndicator
                                                size={30}
                                            />
                                            :
                                            this.props.valueArray.map((item, index) => {
                                                if (this.props.isMapped) {
                                                    return (
                                                        <a key={index}
                                                           className="modal-list-item"
                                                           data-dismiss="modal"
                                                           value="language"
                                                           onClick={() => { this.onItemClick(item) }}>
                                                            {item.name}
                                                        </a>
                                                    );
                                                } else {
                                                    return (
                                                        <a key={index}
                                                           className="modal-list-item"
                                                           data-dismiss="modal"
                                                           value="language"
                                                           onClick={() => { this.onItemClick(item) }}>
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
    }
}

Picker.propTypes = {
    title: PropTypes.string,
    placeholder: PropTypes.string,
    onChange: PropTypes.func,
    id: PropTypes.string,
    value: PropTypes.string,
    valueArray: PropTypes.array,
    isMapped: PropTypes.bool, // best var name , much wow
};

export default Picker;