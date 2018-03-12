import React, {Component} from 'react';
import PropTypes from 'prop-types';
import './SearchForm.css';

class SearchForm extends Component {
    state = {
        programa: '',
    };

    onChange = (event) => {
        this.setState({
            programa: event.target.value,
        })
    };

    onSubmit = () => {
        const {programa} = this.state;
        if (programa !== '') {
            if (programa.length < 7 || programa.length > 7) {
                this.props.onError();
            } else {
                this.props.onSuccess(programa);
            }
        }
    };

    render() {
        return(
            <div className="container form-padding" id="search-faculty-bar" style={{marginTop: 20}}>
                <div className="row compare-faculty">
                    <div className="col-md-offset-1 col-md-10">
                        <p className="enter-faculty-code">
                            შეიყვანეთ ფაკულტეტის
                            <span className="enter-faculty-code-bold">
                                <b> კოდი</b>
                            </span>
                        </p>
                        <div className="compare-input-box">
                            <input
                                onChange={this.onChange}
                                type="text"
                                value={this.state.programa}
                                className="compare-input"
                                id="faculty-code"
                                placeholder="ფაკულტეტის კოდი"
                            />
                            <button
                                onClick={this.onSubmit}
                                type="button"
                                id="load"
                                className="btn btn-primary btn-lg search-button"
                                data-loading-text="იტვირთება..."
                            >
                                ძებნა
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        );
    }
}

SearchForm.propTypes = {
    onError: PropTypes.func,
    onSuccess: PropTypes.func,
};

export default SearchForm;