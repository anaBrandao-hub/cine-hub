// src/components/SearchBar.tsx
import React, { useState } from 'react';
import { Form, Button } from 'react-bootstrap';

interface SearchBarProps {
  onSearch: (query: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch }) => {
  const [query, setQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(query);
  };

  return (
    <Form onSubmit={handleSearch} className="mb-4">
      <Form.Group>
        <Form.Control
          type="text"
          placeholder="Pesquise filmes..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </Form.Group>
      <Button type="submit" variant="primary" className="mt-2">
        Buscar
      </Button>
    </Form>
  );
};

export default SearchBar;
