import React, { Component } from 'react';
import PropTypes from 'prop-types';
import Modal from "react-bootstrap/es/Modal";
import Button from "react-bootstrap/es/Button";

class ErrorModal extends Component {
    render() {
        return(
            <Modal show={this.props.visible} onHide={this.props.onClose}>
                <div style={{backgroundColor: '#F9FAFB'}}>
                    <Modal.Header closeButton>
                        <Modal.Title>
                            <h2 className="modal-title error" style={{paddingBottom: 15, fontSize: 17}}>
                                <i style={{color: 'red', marginTop: 10}} className="glyphicon glyphicon-exclamation-sign" />
                                დაფიქსირდა შეცდომა
                            </h2>
                        </Modal.Title>
                    </Modal.Header>
                </div>
                <Modal.Body>
                    აირჩიეთ არჩევითი საგანი ან უნივერსიტეტი
                </Modal.Body>
                <Modal.Footer>
                    <Button onClick={this.props.onClose}> დახურვა </Button>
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