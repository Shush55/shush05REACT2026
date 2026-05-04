import { Component } from 'react';
import { Pokemon } from '../../types/types';

interface Props {
  item: Pokemon;
}

class Card extends Component<Props> {
  render() {
    const { name, url } = this.props.item;
    return (
      <div style={{
        border: '1px solid #ddd',
        borderRadius: '10px',
        padding: '15px',
        background: 'white',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        <h3 style={{ textTransform: 'capitalize' }}>{name}</h3>
        <p style={{ color: '#666', fontSize: '12px' }}>{url}</p>
      </div>
    );
  }
}

export default Card;