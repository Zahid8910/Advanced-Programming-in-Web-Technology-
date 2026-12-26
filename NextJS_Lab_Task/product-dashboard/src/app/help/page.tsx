export default function HelpPage() {
  return (
    <div className="fade-in mx-auto max-w-3xl space-y-4">
      <h1 className="text-3xl font-bold">Help</h1>
      <p>Use <strong>Products</strong> to browse the inventory.</p>
      <p>Use search or category links to find products. Open <strong>View details</strong> to see a product and edit its price or stock.</p>
      <p>Use <strong>Add Product</strong> to create inventory records. Use <strong>Edit</strong>, <strong>Toggle Active</strong> and <strong>Delete</strong> to maintain existing records.</p>
      <p>Delete actions require confirmation. The Rendering section shows CSR, SSR and SSG examples.</p>
    </div>
  );
}
