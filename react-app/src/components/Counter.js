import React, { Component } from 'react';

// Class component: the count is kept in this.state.
class Counter extends Component {
  constructor(props) {
    super(props);
    // The first value comes from the initialCount prop.
    this.state = { count: props.initialCount };
  }

  increment = () => {
    this.setState((previous) => ({ count: previous.count + 1 }));
  };

  render() {
    return (
      <section>
        <h2>Counter (class component)</h2>
        <p>Count: <strong className="count">{this.state.count}</strong></p>
        <button onClick={this.increment}>Increment</button>
      </section>
    );
  }
}

Counter.defaultProps = { initialCount: 0 };

export default Counter;
