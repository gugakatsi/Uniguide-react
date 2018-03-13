import React, { Component } from 'react';
import PropTypes from 'prop-types';
import './SubjectForm.css';
import DisabledPicker from "../../../components/Inputs/DisabledPicker/DisabledPicker";
import Picker from "../../../components/Inputs/Picker/Picker";
import TextInput from "../../../components/Inputs/TextInput/TextInput";
import SubmitButton from "./SubmitButton";
import InputPicker from "../../../components/Inputs/Picker/InputPicker/InputPicker";
import TopPanel from "../TopPanel/TopPanel";

class SubjectForm extends Component {
    state = {
        ucxoEna: '',
        archeviti: '',
        archevitiValue: '',
        damatebiti: '',
        damatebitiValue: '',
        swavlebisEna: '',
        universiteti: '',
        adgilebi: "",
        adgilmdebareoba: '',
        gadasaxadi: "",
        formData: {
            UcxoEna: [],
            Archeviti: [],
            Swavlebis_Ena: [],
            Universiteti: [],
            Mdebareoba: [],
        },
    };

    onChange = (event) => {
        this.setState({
           [event.target.name]: event.target.value,
        });
    };

    onChangePicker = (id, value) => {
        this.setState({
           [id]: value,
        });
    };

    onChangeArcheviti = (id, subject) => {
        this.setState({
            [id]: subject.name,
            [id+"Value"]: subject.value,
        });
    };

    onSubmit = (event) => {
        if (this.state.archeviti === '' && this.state.universiteti === '' ) {
            this.props.onError();
        } else {
            this.props.onSuccess(this.state);
        }

        event.preventDefault();
    };

    // i am i gonna go to hell? :)
    clearForm = () => {
        this.setState({
            ucxoEna: '',
            archeviti: '',
            archevitiValue: '',
            damatebiti: '',
            damatebitiValue: '',
            swavlebisEna: '',
            universiteti: '',
            adgilebi: "",
            adgilmdebareoba: '',
            gadasaxadi: "",
        });
        document.getElementById('form').reset();
    };

    onFormDataReceived = (data) => {
        localStorage.setItem("SubjectForm", JSON.stringify(data[0]));
        this.setFormData(data[0])
    };

    setFormData = (data) => {
        this.setState({
            formData: data,
        });
    };

    async componentDidMount() {
        if (localStorage.getItem("SubjectForm") === null) {
            fetch('https://api-uniguide.herokuapp.com/v1/assets/form')
                .then(response => response.json())
                .then(data => this.onFormDataReceived(data))
                .catch(error => console.log('server', error))
        } else {
            const form = await localStorage.getItem("SubjectForm");
            this.setFormData(JSON.parse(form));
        }
    };

    render() {
        if (this.props.visible) {
            return(
                <div>
                    {
                        this.props.hasResult
                            ?
                            <div className="row filters border-filter-top" style={{borderTopLeftRadius: 0, borderTopRightRadius: 0}}>
                                <div className="col-md-offset-1 col-md-7 col-sm-6 col-xs-12">
                                    <p className="filter-title">ძირითადი <b>ფილტრები</b></p>
                                </div>
                            </div>
                            :
                            null
                    }
                    <form method="post" onSubmit={this.onSubmit} id={"form"}>
                        <div className="row filters clearfix main-filter">
                            <div className="col-md-offset-1 col-md-2">
                                <DisabledPicker
                                    title={"ქართული"}
                                />
                            </div>
                            <div className="col-md-2">
                                <DisabledPicker
                                    title={"ზოგადი უნარები"}
                                />
                            </div>
                            <div className="col-md-2">
                                <Picker
                                    placeholder={"უცხო ენა"}
                                    title={"აირჩიეთ უცხო ენა"}
                                    id={"ucxoEna"}
                                    value={this.state.ucxoEna}
                                    valueArray={this.state.formData["UcxoEna"]}
                                    onChange={this.onChangePicker}
                                />
                            </div>
                            <div className="col-md-2">
                                <Picker
                                    placeholder={"არჩევითი"}
                                    title={"აირჩიე არჩევითი საგანი"}
                                    id={"archeviti"}
                                    value={this.state.archeviti}
                                    valueArray={this.state.formData["Archeviti"]}
                                    onChange={this.onChangeArcheviti}
                                    isMapped={true}
                                />
                            </div>
                            <div className="col-md-2">
                                <Picker
                                    placeholder={"დამატებითი"}
                                    title={"აირჩიე დამატებითი არჩევითი საგანი"}
                                    id={"damatebiti"}
                                    value={this.state.damatebiti}
                                    valueArray={this.state.formData["Archeviti"]}
                                    onChange={this.onChangeArcheviti}
                                    isMapped={true}
                                />
                            </div>
                        </div>
                        <div className={`row filters clearfix white top-padding ${this.props.hasResult ? "not-white" : ""}`}>
                            <div className="col-md-offset-1 col-md-10">
                                <p className="filter-title">დამატებითი <b>ფილტრები</b></p>
                            </div>
                        </div>
                        <div className={`row filters clearfix white ${this.props.hasResult ? "not-white-padding" : ""}`}>
                            <div className="col-md-offset-1 col-md-2">
                                <Picker
                                    placeholder={"სწავლების ენა"}
                                    title={"აირჩიე სწავლების ენა"}
                                    id={"swavlebisEna"}
                                    value={this.state.swavlebisEna}
                                    valueArray={this.state.formData["Swavlebis_Ena"]}
                                    onChange={this.onChangePicker}
                                />
                            </div>
                            <div className="col-md-2">
                                <InputPicker
                                    placeholder={"უნივერსიტეტი"}
                                    title={"აირჩიე უნივერსიტეტი"}
                                    id={"universiteti"}
                                    value={this.state.universiteti}
                                    valueArray={this.state.formData["Universiteti"]}
                                    onChange={this.onChangePicker}
                                />
                            </div>
                            <div className="col-md-2">
                                <TextInput
                                    placeholder={"მინ. ადგილები"}
                                    onChange={this.onChange}
                                    id="adgilebi"
                                    type={"number"}
                                    value={this.state.adgilebi}
                                />
                            </div>
                            <div className="col-md-2">
                                <Picker
                                    placeholder={"ადგილმდებარეობა"}
                                    title={"აირჩიე ქალაქი"}
                                    id={"adgilmdebareoba"}
                                    value={this.state.adgilmdebareoba}
                                    valueArray={this.state.formData["Mdebareoba"]}
                                    onChange={this.onChangePicker}
                                />
                            </div>
                            <div className="col-md-2">
                                <TextInput
                                    placeholder={"გადასახადი"}
                                    onChange={this.onChange}
                                    type={"number"}
                                    id={"gadasaxadi"}
                                    value={this.state.gadasaxadi}
                                />
                            </div>
                        </div>
                        {
                            this.props.hasResult
                                ?
                                null
                                :
                                <SubmitButton />
                        }
                    </form>
                </div>
            );
        } else {
            return null;
        }
    }
}

SubjectForm.propTypes = {
    hasResult: PropTypes.bool,
    visible: PropTypes.bool,
    onError: PropTypes.func,
    onSuccess: PropTypes.func,
};

export default SubjectForm;