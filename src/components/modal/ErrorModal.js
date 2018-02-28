import React, { Component } from 'react';
import PropTypes from 'prop-types';
import Modal from "react-bootstrap/es/Modal";
import './ErrorModal.css';

class ErrorModal extends Component {
    render() {
        return(
            <Modal show={this.props.visible} onHide={this.props.onClose}>
                <div className="error-header">
                    <Modal.Header closeButton>
                        <Modal.Title>
                            <h2 className="modal-title error error-title">
                                <i className="glyphicon glyphicon-exclamation-sign error-icon" />
                                {this.props.problemTitle}
                            </h2>
                        </Modal.Title>
                    </Modal.Header>
                </div>
                <Modal.Body className="error-content">
                    {this.props.problemContent}
                </Modal.Body>
                <Modal.Footer>
                    <button
                        type="button"
                        onClick={this.props.onClose}
                        className="btn error-close-button"
                        data-dismiss="modal">
                        დახურვა
                    </button>
                </Modal.Footer>
            </Modal>
        );
    }
}

const styles = {};

ErrorModal.propTypes = {
    visible: PropTypes.bool,
    onClose: PropTypes.func,
    problemTitle: PropTypes.string,
    problemContent: PropTypes.string,
};

export default ErrorModal;