import { Component } from "react";

// Props interface for Greeting component
interface GreetingProps {
  name: string;
}

// Functional component with typed props
const Greeting = ({ name }: GreetingProps) => {
  return <div>Hello, {name}!</div>;
};

// State interface for Counter component
interface CounterState {
  count: number;
}

// Class component with typed state
// Changed from Component<{}, CounterState> to Component<Record<string, never>, CounterState>
// Reason: {} (empty object) is ambiguous and accepts any non-nullish value
// Record<string, never> explicitly indicates "no props allowed" - TypeScript best practice
class Counter extends Component<Record<string, never>, CounterState> {
  state: CounterState = {
    count: 0,
  };

  increment = () => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

// Main App component combining both examples
const App = () => {
  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1>TypeScript React Components Demo</h1>

      <div style={{ marginBottom: "20px" }}>
        <h2>Functional Component Example:</h2>
        <Greeting name="TypeScript Developer" />
      </div>

      <div>
        <h2>Class Component Example:</h2>
        <Counter />
      </div>
    </div>
  );
};

export default App;
