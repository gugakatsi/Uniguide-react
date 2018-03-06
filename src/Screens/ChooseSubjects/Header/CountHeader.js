import React, {Component} from 'react';

class CountHeader extends Component {
    state = {
        facultiesCount: 0,
    };

    handleData = (data) => {
        this.setState({
            facultiesCount: data,
        })
    };

    componentDidMount() {
        fetch(this.props.url)
            .then(response => response.json())
            .then(data => this.handleData(data))
            .catch(error => alert(error))
    };

    render() {
        return(
            <div className="container">
                <div className="row">
                    <div className="col-md-12">
                        <p className="search-result"
                           style={{
                               fontWeight: 'bold',
                               fontSize: 16,
                               marginTop: 30,
                               paddingLeft: 30,
                               marginBottom: 5,
                           }}> სულ ნაპოვნია <span className="underline" ><b>{this.state.facultiesCount} ფაკულტეტი</b></span></p>
                    </div>
                </div>
            </div>
        );
    }
}

export default CountHeader;