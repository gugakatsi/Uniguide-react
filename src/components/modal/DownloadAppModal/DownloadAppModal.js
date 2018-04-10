import React, {Component} from 'react';
import styles from './DownloadAppModal.css';

class DownloadAppModal extends  Component {
    constructor() {
        super();
        this.state = {
            isVisible: this._shouldShowModal(),
        };
    }

    onClose = () => {
        localStorage.setItem("appDialog", "yes");
        this.setState({
            isVisible: false,
        });
    };

    onGooglePlayClick = () => {
        window.location.href = 'https://play.google.com/store/apps/details?id=pimpify.gone';
    };

    onAppStoreClick = () => {
        alert('მალე');
    };

    _shouldShowModal = () => {
        return localStorage.getItem("appDialog") === null;
    };

    render() {
        if (this.state.isVisible) {
            return(
                <div className={`${styles.container}`}>
                    <button
                        style={{
                            position: 'absolute',
                            top: 5,
                            right: 20,
                            zIndex: 1,
                            backgroundColor: 'transparent',
                            borderWidth: 0,
                        }}
                        type={"button"}
                        onClick={this.onClose}
                        onTouchStart={this.onClose}
                    >
                        <i
                            className="material-icons google-icon"
                            style={{
                                color: '#FFF',
                                fontSize: 19,
                            }}
                        >
                            close
                        </i>
                    </button>
                    <div className={"container"}>
                        <div className={"row"}>
                            <div className="col-sm-4 col-md-2">
                                <img
                                    src={
                                        require(`../../../assets/images/logo.png`)
                                    }
                                    id="logo"
                                    style={{
                                        width: 80,
                                        marginTop: 40,
                                    }}
                                />
                            </div>
                            <div className="col-sm-2 col-md-5" style={{
                                marginTop: 40
                            }}>
                                <div className="" >
                                    <p className="search-faculty-field" style={{color: '#FFF', fontSize: 14, textAlign: 'center'}}>
                                        გადმოიწერეთ მობილური აპლიკაცია, <b>მუშაობს ინტერნეტის გარეშე, Offline რეჟიმში</b>
                                    </p>
                                </div>
                            </div>
                            <div className={"faculty-buttons storeButtons col-sm-4 col-md-5"} style={{marginTop: 37}}>
                                <button
                                    style={{
                                        height: 70,
                                        background: 'transparent',
                                        borderWidth: 0,
                                    }}
                                    type={"button"}
                                    onClick={this.onGooglePlayClick}
                                >
                                    <img
                                        src={
                                            require(`../../../assets/images/google-play-badge.png`)
                                        }
                                        style={{
                                            height: '100%',
                                            marginTop: 5,
                                            marginLeft: 10,
                                        }}
                                    />
                                </button>
                                <button
                                    style={{
                                        height: 70,
                                        background: 'transparent',
                                        borderWidth: 0,
                                    }}
                                    type={"button"}
                                    onClick={this.onAppStoreClick}
                                >
                                    <img
                                        src={
                                            require(`../../../assets/images/app-store-badge.svg`)
                                        }
                                        id="logo"
                                        style={{
                                            height: '100%',
                                            paddingTop: 10,
                                            paddingBottom: 11,
                                            marginTop: 5,
                                            marginLeft: 10,
                                        }}
                                    />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            );
        } else {
            return null;
        }
    }
}

export default DownloadAppModal;