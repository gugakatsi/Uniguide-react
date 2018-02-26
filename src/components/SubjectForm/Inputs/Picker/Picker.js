import React, { Component } from 'react';
import './Picker.css';
import '../shared.css';
import PropTypes from 'prop-types';

class Picker extends Component {
    render() {
        return(
            <div>
                <input type="text" data-toggle="modal" className="filter-input-filled" data-target=".bs-example-modal-sm" id="language" placeholder={this.props.placeholder} readOnly />
                <span className="glyphicon glyphicon-chevron-down filter-input-arrow" data-toggle="modal" data-target=".bs-example-modal-sm"/>
                <div className="modal fade bs-example-modal-sm" id="modal" tabIndex="-1" role="dialog" aria-labelledby="mySmallModalLabel">
                    <div className="modal-dialog modal-sm" role="document">
                        <div className="modal-content">
                            <div className="modal-header">
                                <button type="button" className="close" data-dismiss="modal" aria-label="Close"><span aria-hidden="true">&times;</span></button>
                                <h4 className="modal-title" id="gridSystemModalLabel">{this.props.title}</h4>
                            </div>
                            <div className="modal-body">
                                <div className="modal-list">
                                    <a className="modal-list-item" value="language">ინგლისური</a>
                                    <a className="modal-list-item" value="language">რუსული</a>
                                    <a className="modal-list-item" value="language">გერმანული</a>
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
};

export default Picker;