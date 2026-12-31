import React, { Component } from 'react';

class Counter extends Component {
    constructor(props) {
        super(props);
        this.state = {
            count: props.initialCount
        };
    }

    increment = () => {
        this.setState({ count: this.state.count + 1 });
    }

    reset = () => {
        this.setState({ count: this.props.initialCount });
    }

    render() {
        return (
            <div>
                <h2>Count: {this.state.count}</h2>
                <button onClick={this.increment}>Increment</button>
                <button onClick={this.reset}>Reset</button>
            </div>
        );
    }
}

// Used when the parent does not pass initialCount
Counter.defaultProps = { initialCount: 0 };

export default Counter;
