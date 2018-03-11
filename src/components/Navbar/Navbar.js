import React from 'react';
import PropTypes from 'prop-types';
import Logo from '../../assets/images/logo-new.png';
import './Navbar.css';

const Navbar = ({currentPath}) => {
        return(
            <nav className="navbar navbar-default menu">
                <div className="container">
                    <div className="navbar-header">
                        <button type="button" className="navbar-toggle collapsed" data-toggle="collapse" data-target="#bs-example-navbar-collapse-1" aria-expanded="false">
                            <span className="sr-only">Toggle navigation</span>
                            <span className="icon-bar"/>
                            <span className="icon-bar"/>
                            <span className="icon-bar"/>
                        </button>
                        <a className="navbar-brand" href="/">
                            <img src={Logo} alt="uniguide.ge" />
                        </a>
                    </div>
                    <div className="collapse navbar-collapse" id="bs-example-navbar-collapse-1">
                        <ul className="nav navbar-nav">
                            <li>
                                <a href="/" style={{
                                    marginRight: '25px',
                                    fontWeight: `${currentPath === '/' ? '1000' : ''}`
                                }}>
                                    <span className={`${currentPath === '/' ? 'marked' : ''}`}/>
                                    აირჩიე საგნები
                                </a>
                            </li>
                            <li>
                                <a href="/search" style={{
                                    fontWeight: `${currentPath === '/search' ? '1000' : ''}`
                                }}>
                                    <span className={`${currentPath === '/search' ? 'marked' : ''}`}/>
                                    შეადარე ქულები
                                </a>
                            </li>
                        </ul>
                        <ul className="nav navbar-nav navbar-right favorite-ul">
                            <li>
                                <a className="favourite-cursor" href={"/favorites"}>
                                    ფავორიტები
                                    <span className="badge favourite-badge" >{localStorage.length}</span>
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>
        );
};

Navbar.propTypes = {
    currentPath: PropTypes.string,
};

export default Navbar;