import { Component } from 'react';

interface Props {
  initialValue: string;
  onSearch: (term: string) => void;
}

interface State {
  value: string;
}

class Search extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { value: props.initialValue };
  }

  handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ value: e.target.value });
  };

  handleClick = () => {
    this.props.onSearch(this.state.value);
  };

  render() {
    return (
      <div style={{
        padding: '20px',
        background: '#f5f5f5',
        display: 'flex',
        gap: '10px'
      }}>
        <input
          type="text"
          value={this.state.value}
          onChange={this.handleChange}
          placeholder="Search pokemon..."
          style={{
            padding: '10px',
            fontSize: '16px',
            width: '300px',
            borderRadius: '8px',
            border: '1px solid #ccc'
          }}
        />
        <button
          onClick={this.handleClick}
          style={{
            padding: '10px 20px',
            fontSize: '16px',
            borderRadius: '8px',
            background: '#3b82f6',
            color: 'white',
            border: 'none',
            cursor: 'pointer'
          }}
        >
          Search
        </button>
      </div>
    );
  }
}

export default Search;