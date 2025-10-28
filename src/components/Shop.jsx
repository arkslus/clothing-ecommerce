export default function Shop({ children }) {
  return (
    <section id="shop">
      <h2>Shop Sixtin's online clothing store today!</h2>
      <ul id="products">{children}</ul>
    </section>
  );
}
