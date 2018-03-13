import React, {Component} from 'react';
import '../../shared.css';
import '../Picker.css';
import styles from './InputPicker.css';
import TextInput from "../../TextInput/TextInput";
import LoadingIndicator from "../../../LoadingIndicator/LoadingIndicator";

class InputPicker extends Component {
    state = {
        universityInput: '',
        universityArray: [],
    };

    // road to hell vol. 2
    onChange = (event) => {
        this.setState({
            universityInput: event.target.value,
        });

        const newArray = this.props.valueArray.filter((item) => {
            return item.includes(this.state.universityInput);
        });

        this.setState({
            universityArray: newArray,
        });
    };

    onItemClick = (value) => {
        this.props.onChange(this.props.id, value);
    };

    render() {
        const {value, id, placeholder, valueArray, title} = this.props;
        const universities = this.state.universityArray.length ? this.state.universityArray : valueArray;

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
                    <div className="modal-dialog modal-sm" role="document" style={{margin: 'auto'}}>
                        <div className={styles.modal_content}>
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
                                <TextInput
                                    color={"#21C8FF"}
                                    placeholder={"მაგ: ივანე ჯავახიშვილის სახელობის..."}
                                    id="sparkle"
                                    onChange={this.onChange}
                                    type={"text"}
                                    value={this.state.universityInput}
                                />
                                <div className="modal-list modal-list-university">
                                    {
                                        universities.length === 0
                                            ?
                                            <LoadingIndicator
                                                size={30}
                                            />
                                            :
                                            universities.map((item, index) => {
                                                return (
                                                    <a key={index}
                                                       className="modal-list-item"
                                                       style={{paddingBottom: 10}}
                                                       data-dismiss="modal"
                                                       value="language"
                                                       onClick={() => { this.onItemClick(item) }}>
                                                        {item}
                                                    </a>
                                                );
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

export default InputPicker;