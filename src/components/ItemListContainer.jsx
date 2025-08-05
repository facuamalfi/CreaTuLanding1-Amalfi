// src/components/ItemListContainer.jsx

const ItemListContainer = ({ greeting }) => {
  return (
    <section style={{ padding: '2rem', textAlign: 'center' }}>
      <h2>{greeting}</h2>
    </section>
  );
};

export default ItemListContainer;
