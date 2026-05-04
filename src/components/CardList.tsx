import { Component } from 'react';
import Card from '../Card/Card';
import { Pokemon } from '../../types/types';

interface Props {
  items: Pokemon[];
}

class CardList extends Component<Props> {
  render() {
    const { items } = this.props;

    if (items.length === 0) {
      return <p style={{ padding: '20px' }}>No results found</p>;
    }

    return (
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
        gap: '15px',
        padding: '20px'
      }}>
        {items.map((item) => (
          <Card key={item.name} item={item} />
        ))}
      </div>
    );
  }
}

export default CardList;